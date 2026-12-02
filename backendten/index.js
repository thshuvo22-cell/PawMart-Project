const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const port = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log(`[REQUEST] ${req.method} ${req.originalUrl}`);
    next();
});
const uri = `mongodb+srv://${encodeURIComponent(process.env.DB_USER)}:${encodeURIComponent(process.env.DB_PASS)}@cluster0.r61nha6.mongodb.net/?retryWrites=true&w=majority`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
   
    await client.connect();
    const database = client.db('petService');
    const petService = database.collection('service');
    const ordersCollections = database.collection('orders');
    const usersCollection = database.collection('users');
    const appointmentsCollection = database.collection('appointments');

    
    // PawCare AI - Pet Health Assistant
    app.post('/api/pet-ai/chat', async (req, res) => {
      try {
        const { message, petType, petName, petAge } = req.body || {};

        // Validate user message
        if (!message || typeof message !== 'string' || !message.trim()) {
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

        // API key must stay in environment variables
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
          return res.status(503).json({
            success: false,
            message: 'Pet AI is not configured yet.'
          });
        }

        // Load official Gemini SDK
        const { GoogleGenAI } = await import('@google/genai');

        const ai = new GoogleGenAI({
          apiKey: apiKey
        });

        const systemInstruction = `
You are PawCare AI, a helpful pet health and care assistant
inside the PawMart website.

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
Pet Type: ${String(petType || 'Not specified').slice(0, 50)}
Pet Name: ${String(petName || 'Not specified').slice(0, 50)}
Pet Age: ${String(petAge || 'Not specified').slice(0, 50)}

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

        res.status(200).json({
          success: true,
          answer: response.text || 'Sorry, I could not generate a response.'
        });

      } catch (error) {
        console.error('PawCare AI Error:', error);

        res.status(500).json({
          success: false,
          message: 'PawCare AI is temporarily unavailable. Please try again.'
        });
      }
    });

    console.log("PawCare AI route registered successfully");

    app.post('/appointments', async (req, res) => {
      try {
        const { doctorName, doctorSpecialty, customerEmail } = req.body;

        if (!doctorName || !customerEmail) {
          return res.status(400).send({
            message: 'Doctor name and customer email are required.'
          });
        }

        // Calculate tomorrow's date using Bangladesh timezone
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Dhaka',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).formatToParts(new Date());

        const getPart = (type) =>
          parts.find(item => item.type === type).value;

        const tomorrow = new Date(Date.UTC(
          Number(getPart('year')),
          Number(getPart('month')) - 1,
          Number(getPart('day')) + 1
        ));

        const appointmentDate = [
          tomorrow.getUTCFullYear(),
          String(tomorrow.getUTCMonth() + 1).padStart(2, '0'),
          String(tomorrow.getUTCDate()).padStart(2, '0')
        ].join('-');

        const appointment = {
          doctorName: String(doctorName).trim(),
          doctorSpecialty: String(doctorSpecialty || '').trim(),
          customerEmail: String(customerEmail).trim().toLowerCase(),
          appointmentDate,
          visitingHours: '10:00 AM - 5:00 PM',
          status: 'Booked',
          createdAt: new Date()
        };

        const result = await appointmentsCollection.insertOne(appointment);

        res.status(201).send({
          success: true,
          message: 'Appointment booked successfully!',
          appointmentId: result.insertedId,
          appointment
        });

      } catch (error) {
        console.error('Appointment booking error:', error);
        res.status(500).send({
          message: 'Failed to book appointment.'
        });
      }
    });

    // 🔹 Register user (default role: customer)
    app.post('/users', async (req, res) => {
      const user = req.body;

      const existingUser = await usersCollection.findOne({ email: user.email });
      if (existingUser) {
        return res.send({ message: 'User already exists' });
      }

      const newUser = {
        name: user.name,
        email: user.email,
        photoURL: user.photoURL,
        role:user.role || 'customer',         
        createdAt: new Date()
      };

      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    // 🔹 Get user role by email
    app.get('/users/:email', async (req, res) => {
      const email = req.params.email;
      const result = await usersCollection.findOne({ email });
      res.send(result);
    });
    
    // 🔹 Get all users (Admin)
  app.get('/users', async (req, res) => {
    const result = await usersCollection.find().toArray();
    res.send(result);
  });
  app.delete('/users/:id', async (req, res) => {
  const id = req.params.id;
  const result = await usersCollection.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});



    app.post('/services', async (req, res)=>{
      const data = req.body;
     data.createdAt = new Date();
      console.log(data); 
      const result = await petService.insertOne(data);
      res.send(result); 
    })


     app.get('/services', async (req, res)=>{
  const { category, location } = req.query;
  console.log('Category:', category, 'Location:', location);
  
  const query = {};

  if(category){
    query.category = category;
  }

  if(location && location.trim() !== ""){
    query.location = { $regex: new RegExp(`^${location}$`, 'i') };
  }

  const result = await petService.find(query).toArray();
  res.send(result);
})


     app.get('/services/:id', async(req, res)=>{
       const id = req.params
       console.log(id);

       const query = {_id: new ObjectId(id)}
       const result = await petService.findOne(query)
       res.send(result);
     })

     app.get('/myservices', async(req, res)=>{
      const email = req.query.email;
      const query = {email: email};
      const result = await petService.find(query).toArray();
      res.send(result);      
     })

     app.put('/update/:id', async(req, res)=>{
      const data = req.body;
      const id = req.params.id;
      const query = {_id: new ObjectId(id)}
      const updateService = {
        $set: data
      }
      const result = await petService.updateOne(query, updateService);
      res.send(result);
     })

      app.delete('/delete/:id', async(req, res)=>{
      const id = req.params.id
      const query = {_id: new ObjectId(id)}
      const result = await petService.deleteOne(query);
      res.send(result); 
      });

    app.post('/orders', async(req, res)=>{
      const data = req.body;
      console.log(data);
      const result = await ordersCollections.insertOne(data);
      res.send(result);
    })
    app.get('/orders', async(req, res)=>{
      const result = await ordersCollections.find().toArray();
      res.status(200).send(result);
    })
    // GET total counts
app.get('/stats', async (req,res)=>{
  const usersCount = await usersCollection.countDocuments();
  const servicesCount = await petService.countDocuments();
  const ordersCount = await ordersCollections.countDocuments();
  res.send({ usersCount, servicesCount, ordersCount });
});


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

    // await client.close();
  }
}
app.get('/', (req, res) => {
    res.send('Hello developer');
});

run()
    .then(() => {
        app.listen(port, () => {
            console.log(`server is running ${port}`);
        });
    })
    .catch((error) => {
        console.error('Backend startup failed:', error);
        process.exit(1);
    });