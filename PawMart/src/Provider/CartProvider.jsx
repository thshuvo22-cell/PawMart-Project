import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'pawmart-cart-v1';

const readStoredItems = () => {
  if (typeof window === 'undefined') return [];

  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Could not read the saved PawMart cart:', error);
    return [];
  }
};

const getListingId = (listing) => String(listing?._id || listing?.id || '');
const isPetCategory = (category) => String(category || '').trim().toLowerCase() === 'pets';
const toPrice = (value) => {
  const parsed = Number(String(value ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readStoredItems);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.warn('Could not save the PawMart cart:', error);
    }
  }, [items]);

  const addToCart = useCallback((listing) => {
    const id = getListingId(listing);
    if (!id) return { added: false, reason: 'missing-id' };

    const category = String(listing?.category || '').trim();
    const type = isPetCategory(category) ? 'adoption' : 'product';
    const existingItem = items.find((item) => item.id === id);
    if (type === 'adoption' && existingItem) {
      return { added: false, reason: 'already-saved', type };
    }

    const nextItem = {
      id,
      name: String(listing?.name || listing?.productName || 'PawMart item'),
      category,
      type,
      price: toPrice(listing?.price),
      image: String(listing?.image || ''),
      description: String(listing?.description || ''),
      location: String(listing?.location || ''),
      ownerEmail: String(listing?.email || listing?.ownerEmail || ''),
      quantity: 1,
    };

    setItems((current) => {
      const existingIndex = current.findIndex((item) => item.id === id);
      if (existingIndex === -1) return [...current, nextItem];

      // A pet is a unique adoption listing; it cannot have quantity > 1.
      if (type === 'adoption') return current;

      return current.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: Math.min(Number(item.quantity || 1) + 1, 99) }
          : item
      );
    });

    return { added: true, type };
  }, [items]);

  const removeFromCart = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== String(id)));
  }, []);

  const updateQuantity = useCallback((id, nextQuantity) => {
    const safeQuantity = Math.max(1, Math.min(99, Math.floor(Number(nextQuantity) || 1)));
    setItems((current) => current.map((item) => {
      if (item.id !== String(id)) return item;
      if (item.type === 'adoption') return { ...item, quantity: 1 };
      return { ...item, quantity: safeQuantity };
    }));
  }, []);

  const clearProducts = useCallback(() => {
    setItems((current) => current.filter((item) => item.type !== 'product'));
  }, []);

  const clearAdoptions = useCallback(() => {
    setItems((current) => current.filter((item) => item.type !== 'adoption'));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const productItems = useMemo(
    () => items.filter((item) => item.type === 'product'),
    [items]
  );
  const adoptionItems = useMemo(
    () => items.filter((item) => item.type === 'adoption'),
    [items]
  );
  const productCount = useMemo(
    () => productItems.reduce((total, item) => total + Number(item.quantity || 1), 0),
    [productItems]
  );
  const adoptionCount = adoptionItems.length;
  const itemCount = productCount + adoptionCount;
  const productSubtotal = useMemo(
    () => productItems.reduce(
      (total, item) => total + toPrice(item.price) * Number(item.quantity || 1),
      0
    ),
    [productItems]
  );

  const value = useMemo(() => ({
    items,
    productItems,
    adoptionItems,
    productCount,
    adoptionCount,
    itemCount,
    productSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearProducts,
    clearAdoptions,
    clearCart,
  }), [
    items,
    productItems,
    adoptionItems,
    productCount,
    adoptionCount,
    itemCount,
    productSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearProducts,
    clearAdoptions,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }
  return context;
};
