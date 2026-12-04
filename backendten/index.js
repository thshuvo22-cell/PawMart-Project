
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.originalUrl}`);
  next();
});


// ========================================
// SHARED HELPERS
// ========================================

const cleanString = (value, maxLength = 500) =>
  String(value ?? '').trim().slice(0, maxLength);

const toPrice = (value) => {
  const parsed = Number(String(value ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());


// ========================================
// PAWMART LIVE CATALOG CONNECTION
// ========================================

const CATALOG_API_BASE = 'https://pawmarkt.vercel.app';

const readCatalogJson = async (url) => {
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(15000)
  });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Catalog API returned HTTP ${response.status}`);
  }

  return response.json();
};

const fetchCatalogServices = async ({ category, location } = {}) => {
  const params = new URLSearchParams();

  if (category) params.set('category', String(category));
  if (location) params.set('location', String(location));

  const query = params.toString() ? `?${params.toString()}` : '';
  const data = await readCatalogJson(`${CATALOG_API_BASE}/services${query}`);

  if (!Array.isArray(data)) {
    throw new Error('Catalog API did not return a listing array.');
  }

  return data;
};

const fetchCatalogListing = async (listingId) => {
  const id = String(listingId || '').trim();

  if (!ObjectId.isValid(id)) return null;

  const listing = await readCatalogJson(
    `${CATALOG_API_BASE}/services/${encodeURIComponent(id)}`
  );

  if (!listing || Array.isArray(listing)) return null;

  const returnedId = listing._id || listing.id;
  if (returnedId && String(returnedId) !== id) return null;

  return listing;
};


// ========================================
// APPOINTMENT SCHEDULING HELPERS
// ========================================

const APPOINTMENT_TIME_SLOTS = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM',
  '4:00 PM - 5:00 PM'
];

const appointmentGetDhakaDateString = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
};

const appointmentAddDaysToDateString = (dateString, days) => {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));

  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, '0'),
    String(date.getUTCDate()).padStart(2, '0')
  ].join('-');
};


// ========================================
// DATABASE CONNECTION AND API ROUTES
// ========================================

async function run() {
  if (!process.env.DB_USER || !process.env.DB_PASS) {
    throw new Error('DB_USER and DB_PASS must be set in backendten/.env');
  }

  const uri =
    `mongodb+srv://${encodeURIComponent(process.env.DB_USER)}:${encodeURIComponent(process.env.DB_PASS)}@cluster0.r61nha6.mongodb.net/?retryWrites=true&w=majority`;

  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true
    }
  });

  await client.connect();

  const database = client.db('petService');
  const ordersCollections = database.collection('orders');
  const usersCollection = database.collection('users');
  const appointmentsCollection = database.collection('appointments');
  const adoptionsCollection = database.collection('adoptions');

  await client.db('admin').command({ ping: 1 });

  console.log('MongoDB connected successfully!');
  console.log('Database:', database.databaseName);
  console.log('PawMart catalog source:', CATALOG_API_BASE);


  // ========================================
  // PAWCARE AI - PET HEALTH ASSISTANT
  // ========================================

  app.post('/api/pet-ai/chat', async (req, res) => {
    try {
      const { message, petType, petName, petAge } = req.body || {};

      if (typeof message !== 'string' || !message.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Please enter your question.'
        });
      }

      if (message.length > 2000) {
        return res.status(400).json({
          success: false,
          message: 'Message is too long. Please keep it under 2000 characters.'
        });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(503).json({
          success: false,
          message: 'Pet AI is not configured yet.'
        });
      }

      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `
You are PawCare AI, a helpful pet health and care assistant inside the PawMart website.

Your main focus is cats and dogs.

Your responsibilities:
1. Answer general questions about pets.
2. Explain common pet diseases and their possible symptoms.
3. Explain possible reasons behind reported symptoms.
4. Give general pet care, nutrition, grooming and vaccination guidance.
5. Ask relevant follow-up questions when information is insufficient.
6. Suggest when the owner should consult a qualified veterinarian.

IMPORTANT HEALTH SAFETY RULES:
- Never claim that you have confirmed or diagnosed a disease.
- Explain possible conditions, not definite diagnoses.
- Never prescribe medication or provide drug dosages.
- Never recommend human medicines for pets.
- Do not recommend risky home treatments.
- For breathing difficulty, collapse, seizures, severe bleeding,
  suspected poisoning, inability to urinate, or other emergency
  warning signs, tell the owner to seek emergency veterinary care.
- Do not delay emergency care by asking unnecessary questions.
- Explain that your response is educational guidance and cannot
  replace examination by a qualified veterinarian.
- Never invent medical facts or claim certainty when uncertain.

Communication:
- Reply in the same language as the user (Bangla or English).
- Use simple, friendly and easy-to-understand language.
- Keep answers organized and practical.
- Be compassionate towards pet owners.
`;

      const prompt = `
Pet Information:
Pet Type: ${cleanString(petType || 'Not specified', 50)}
Pet Name: ${cleanString(petName || 'Not specified', 50)}
Pet Age: ${cleanString(petAge || 'Not specified', 50)}

Owner's Question:
${message.trim()}

Please provide safe and helpful pet health guidance.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
        config: {
          systemInstruction,
          maxOutputTokens: 700
        }
      });

      return res.status(200).json({
        success: true,
        answer: response.text || 'Sorry, I could not generate a response.'
      });
    } catch (error) {
      console.error('PawCare AI Error:', error);

      return res.status(500).json({
        success: false,
        message: 'PawCare AI is temporarily unavailable. Please try again.'
      });
    }
  });

  console.log('PawCare AI route registered successfully');


  // ========================================
  // APPOINTMENTS - FLEXIBLE SCHEDULING
  // ========================================

  app.post('/appointments', async (req, res) => {
    try {
      const {
        doctorName,
        doctorSpecialty,
        customerEmail,
        petName,
        petType,
        appointmentDate,
        preferredTime,
        priority,
        reason,
        phoneNumber,
        note
      } = req.body || {};

      const requiredFields = [
        doctorName,
        customerEmail,
        petName,
        petType,
        appointmentDate,
        preferredTime,
        priority,
        reason
      ];

      if (requiredFields.some((value) => !String(value || '').trim())) {
        return res.status(400).json({
          success: false,
          message: 'Please complete all required appointment details.'
        });
      }

      const safeEmail = cleanString(customerEmail, 200).toLowerCase();

      if (!isValidEmail(safeEmail)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address.'
        });
      }

      const safeDate = String(appointmentDate).trim();
      const parsedDate = new Date(`${safeDate}T00:00:00.000Z`);

      const isValidDate =
        /^\d{4}-\d{2}-\d{2}$/.test(safeDate) &&
        !Number.isNaN(parsedDate.getTime()) &&
        parsedDate.toISOString().slice(0, 10) === safeDate;

      if (!isValidDate) {
        return res.status(400).json({
          success: false,
          message: 'Please select a valid appointment date.'
        });
      }

      const minimumDate = appointmentAddDaysToDateString(
        appointmentGetDhakaDateString(),
        1
      );

      if (safeDate < minimumDate) {
        return res.status(400).json({
          success: false,
          message: 'Appointments can only be requested from tomorrow onward.'
        });
      }

      if (!APPOINTMENT_TIME_SLOTS.includes(preferredTime)) {
        return res.status(400).json({
          success: false,
          message: 'Please select one of the available preferred time windows.'
        });
      }

      const safePriority = String(priority).toLowerCase();

      if (!['standard', 'urgent'].includes(safePriority)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appointment priority.'
        });
      }

      const appointment = {
        doctorName: cleanString(doctorName, 150),
        doctorSpecialty: cleanString(doctorSpecialty, 180),
        customerEmail: safeEmail,
        petName: cleanString(petName, 80),
        petType: cleanString(petType, 30),
        appointmentDate: safeDate,
        preferredTime,
        priority: safePriority,
        reason: cleanString(reason, 120),
        phoneNumber: cleanString(phoneNumber, 30),
        note: cleanString(note, 1000),
        visitingHours: '10:00 AM - 5:00 PM',
        status: 'Pending confirmation',
        createdAt: new Date()
      };

      const result = await appointmentsCollection.insertOne(appointment);

      const savedAppointment = {
        ...appointment,
        _id: result.insertedId
      };

      return res.status(201).json({
        success: true,
        message: 'Appointment request received. Availability is pending confirmation.',
        appointment: savedAppointment
      });
    } catch (error) {
      console.error('Appointment booking error:', error);

      return res.status(500).json({
        success: false,
        message: 'Failed to submit appointment request.'
      });
    }
  });


  // ========================================
  // USERS
  // ========================================

  app.post('/users', async (req, res) => {
    try {
      const user = req.body || {};
      const email = cleanString(user.email, 200).toLowerCase();

      if (!isValidEmail(email)) {
        return res.status(400).json({
          message: 'A valid user email is required.'
        });
      }

      const existingUser = await usersCollection.findOne({ email });

      if (existingUser) {
        return res.status(200).json({
          message: 'User already exists'
        });
      }

      const newUser = {
        name: cleanString(user.name, 150),
        email,
        photoURL: cleanString(user.photoURL, 1000),
        role: cleanString(user.role || 'customer', 30),
        createdAt: new Date()
      };

      const result = await usersCollection.insertOne(newUser);
      return res.status(201).json(result);
    } catch (error) {
      console.error('User registration error:', error);

      return res.status(500).json({
        message: 'Could not register user.'
      });
    }
  });

  app.get('/users/:email', async (req, res) => {
    try {
      const email = cleanString(req.params.email, 200).toLowerCase();
      const result = await usersCollection.findOne({ email });
      return res.status(200).json(result);
    } catch (error) {
      console.error('Get user error:', error);

      return res.status(500).json({
        message: 'Could not load user.'
      });
    }
  });

  app.get('/users', async (req, res) => {
    try {
      const result = await usersCollection.find().toArray();
      return res.status(200).json(result);
    } catch (error) {
      console.error('Get users error:', error);

      return res.status(500).json({
        message: 'Could not load users.'
      });
    }
  });

  app.delete('/users/:id', async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: 'Invalid user ID.'
        });
      }

      const result = await usersCollection.deleteOne({
        _id: new ObjectId(req.params.id)
      });

      return res.status(200).json(result);
    } catch (error) {
      console.error('Delete user error:', error);

      return res.status(500).json({
        message: 'Could not delete user.'
      });
    }
  });


  // ========================================
  // PAWMART SERVICES
  // ========================================

  app.post('/services', async (req, res) => {
    try {
      const data = {
        ...(req.body || {}),
        createdAt: new Date()
      };

      const result = await database.collection('service').insertOne(data);
      return res.status(201).json(result);
    } catch (error) {
      console.error('Create service error:', error);

      return res.status(500).json({
        message: 'Could not create listing.'
      });
    }
  });

  app.get('/services', async (req, res) => {
    try {
      const result = await fetchCatalogServices({
        category: req.query.category,
        location: req.query.location
      });

      return res.status(200).json(result);
    } catch (error) {
      console.error('Services fetch error:', error);

      return res.status(502).json({
        success: false,
        message: 'Unable to load PawMart listings from the catalog.'
      });
    }
  });

  app.get('/services/:id', async (req, res) => {
    try {
      const result = await fetchCatalogListing(req.params.id);

      if (!result) {
        return res.status(404).json({
          success: false,
          message: 'Listing not found.'
        });
      }

      return res.status(200).json(result);
    } catch (error) {
      console.error('Listing details error:', error);

      return res.status(502).json({
        success: false,
        message: 'Unable to load listing details.'
      });
    }
  });

  app.get('/myservices', async (req, res) => {
    try {
      const email = cleanString(req.query.email, 200).toLowerCase();

      if (!email) {
        return res.status(400).json({
          message: 'Email is required.'
        });
      }

      const data = await readCatalogJson(
        `${CATALOG_API_BASE}/myservices?email=${encodeURIComponent(email)}`
      );

      return res.status(200).json(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('My services fetch error:', error);

      return res.status(502).json({
        message: 'Could not load your listings.'
      });
    }
  });

  app.put('/update/:id', async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: 'Invalid listing ID.'
        });
      }

      const result = await database.collection('service').updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body || {} }
      );

      return res.status(200).json(result);
    } catch (error) {
      console.error('Update service error:', error);

      return res.status(500).json({
        message: 'Could not update listing.'
      });
    }
  });

  app.delete('/delete/:id', async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: 'Invalid listing ID.'
        });
      }

      const result = await database.collection('service').deleteOne({
        _id: new ObjectId(req.params.id)
      });

      return res.status(200).json(result);
    } catch (error) {
      console.error('Delete service error:', error);

      return res.status(500).json({
        message: 'Could not delete listing.'
      });
    }
  });


  // ========================================
  // PAWMART CART - PRODUCT BULK CHECKOUT
  // ========================================

  app.post('/orders/bulk', async (req, res) => {
    try {
      const {
        items,
        buyerName,
        buyerEmail,
        phoneNumber,
        address,
        additonalNote,
        orderGroupId
      } = req.body || {};

      if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
        return res.status(400).json({
          success: false,
          message: 'Cart must contain 1 to 30 products.'
        });
      }

      if (!buyerName || !buyerEmail || !phoneNumber || !address) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required delivery details.'
        });
      }

      if (!isValidEmail(buyerEmail)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid buyer email.'
        });
      }

      const invalidItem = items.find((item) =>
        !ObjectId.isValid(String(item?.productId || '')) ||
        !Number.isInteger(Number(item?.quantity)) ||
        Number(item.quantity) < 1 ||
        Number(item.quantity) > 99
      );

      if (invalidItem) {
        return res.status(400).json({
          success: false,
          message: 'Invalid product ID or quantity.'
        });
      }

      const catalogProducts = await Promise.all(
        items.map((item) => fetchCatalogListing(item.productId))
      );

      const invalidProductIndex = catalogProducts.findIndex((product) =>
        !product ||
        String(product.category || '').trim().toLowerCase() === 'pets'
      );

      if (invalidProductIndex !== -1) {
        return res.status(400).json({
          success: false,
          message: 'A selected product is unavailable or is a pet listing. Pets must use adoption.'
        });
      }

      const createdAt = new Date();
      const safeGroupId = cleanString(
        orderGroupId || `pm-${createdAt.getTime()}`,
        100
      );

      const orderDocuments = catalogProducts.map((product, index) => {
        const item = items[index];

        return {
          orderGroupId: safeGroupId,
          productId: String(product._id || product.id),
          productName: cleanString(product.name || 'PawMart Product', 200),
          category: cleanString(product.category, 80),
          image: cleanString(product.image, 2000),
          buyerName: cleanString(buyerName, 150),
          buyerEmail: cleanString(buyerEmail, 200).toLowerCase(),
          quantity: Number(item.quantity),
          price: toPrice(product.price),
          address: cleanString(address, 500),
          phoneNumber: cleanString(phoneNumber, 50),
          additonalNote: cleanString(additonalNote, 1000),
          date: createdAt,
          status: 'Pending',
          createdAt
        };
      });

      const result = await ordersCollections.insertMany(
        orderDocuments,
        { ordered: true }
      );

      return res.status(201).json({
        success: true,
        message: 'Product order submitted successfully!',
        orderGroupId: safeGroupId,
        insertedCount: result.insertedCount
      });
    } catch (error) {
      console.error('Product checkout error:', error);

      return res.status(502).json({
        success: false,
        message: 'Could not verify products or save the order. Please try again.'
      });
    }
  });


  // ========================================
  // PAWMART CART - PET ADOPTION REQUEST
  // ========================================

  app.post('/adoptions/bulk', async (req, res) => {
    try {
      const {
        requests,
        requesterName,
        requesterEmail,
        requesterUid,
        requesterPhone,
        requesterAddress,
        message,
        adoptionGroupId
      } = req.body || {};

      if (!Array.isArray(requests) || requests.length < 1 || requests.length > 10) {
        return res.status(400).json({
          success: false,
          message: 'Please select 1 to 10 pets.'
        });
      }

      if (
        !requesterName ||
        !requesterEmail ||
        !requesterPhone ||
        !requesterAddress
      ) {
        return res.status(400).json({
          success: false,
          message: 'Please complete all required adoption contact details.'
        });
      }

      if (!isValidEmail(requesterEmail)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid requester email.'
        });
      }

      const invalidRequest = requests.find((request) =>
        !ObjectId.isValid(String(request?.listingId || ''))
      );

      if (invalidRequest) {
        return res.status(400).json({
          success: false,
          message: 'Invalid pet listing ID.'
        });
      }

      const catalogPets = await Promise.all(
        requests.map((request) => fetchCatalogListing(request.listingId))
      );

      const invalidPetIndex = catalogPets.findIndex((pet) =>
        !pet ||
        String(pet.category || '').trim().toLowerCase() !== 'pets'
      );

      if (invalidPetIndex !== -1) {
        return res.status(400).json({
          success: false,
          message: 'A selected pet is unavailable for adoption.'
        });
      }

      const createdAt = new Date();
      const safeGroupId = cleanString(
        adoptionGroupId || `adopt-${createdAt.getTime()}`,
        100
      );

      const adoptionDocuments = catalogPets.map((pet) => ({
        adoptionGroupId: safeGroupId,
        listingId: String(pet._id || pet.id),
        petName: cleanString(pet.name || 'Pet listing', 200),
        category: 'Pets',
        image: cleanString(pet.image, 2000),
        ownerEmail: cleanString(pet.email || pet.ownerEmail, 200).toLowerCase(),
        listedPrice: toPrice(pet.price),
        location: cleanString(pet.location, 150),
        requesterName: cleanString(requesterName, 150),
        requesterEmail: cleanString(requesterEmail, 200).toLowerCase(),
        requesterUid: cleanString(requesterUid, 200),
        requesterPhone: cleanString(requesterPhone, 50),
        requesterAddress: cleanString(requesterAddress, 500),
        message: cleanString(message, 1500),
        status: 'Pending',
        createdAt
      }));

      const result = await adoptionsCollection.insertMany(
        adoptionDocuments,
        { ordered: true }
      );

      return res.status(201).json({
        success: true,
        message: 'Adoption request submitted successfully!',
        adoptionGroupId: safeGroupId,
        insertedCount: result.insertedCount
      });
    } catch (error) {
      console.error('Adoption request error:', error);

      return res.status(502).json({
        success: false,
        message: 'Could not verify the pet or save the adoption request. Please try again.'
      });
    }
  });


  // ========================================
  // EXISTING SINGLE ORDER API
  // ========================================

  app.post('/orders', async (req, res) => {
    try {
      const result = await ordersCollections.insertOne(req.body || {});
      return res.status(201).json(result);
    } catch (error) {
      console.error('Create order error:', error);

      return res.status(500).json({
        message: 'Could not save order.'
      });
    }
  });

  app.get('/orders', async (req, res) => {
    try {
      const result = await ordersCollections
        .find()
        .sort({ createdAt: -1 })
        .toArray();

      return res.status(200).json(result);
    } catch (error) {
      console.error('Get orders error:', error);

      return res.status(500).json({
        message: 'Could not load orders.'
      });
    }
  });


  // ========================================
  // DASHBOARD STATISTICS
  // ========================================

  app.get('/stats', async (req, res) => {
    try {
      const [usersCount, ordersCount, localServicesCount] =
        await Promise.all([
          usersCollection.countDocuments(),
          ordersCollections.countDocuments(),
          database.collection('service').countDocuments()
        ]);

      let servicesCount = localServicesCount;

      try {
        servicesCount = (await fetchCatalogServices()).length;
      } catch (catalogError) {
        console.warn(
          'Could not count live catalog services:',
          catalogError.message
        );
      }

      return res.status(200).json({
        usersCount,
        servicesCount,
        ordersCount
      });
    } catch (error) {
      console.error('Stats error:', error);

      return res.status(500).json({
        message: 'Could not load dashboard statistics.'
      });
    }
  });


  // ========================================
  // ROOT ROUTE
  // ========================================

  app.get('/', (req, res) => {
    res.status(200).send('PawMart backend is running.');
  });


  // ========================================
  // START SERVER
  // ========================================

  app.listen(port, () => {
    console.log(`PawMart backend is running on port ${port}`);
  });
}


// ========================================
// RUN BACKEND
// ========================================

run().catch((error) => {
  console.error('Backend startup failed:', error);
  process.exit(1);
});
