import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Medicine,
  Pharmacy,
  PharmacyInventoryItem,
  CartItem,
  Order,
  OrderStatus,
  MedicineReminder,
  RecentSearch,
  ToastMessage,
  DeliveryType,
  User,
  RegisterUserData
} from '../types';
import {
  INITIAL_MEDICINES,
  INITIAL_PHARMACIES,
  INITIAL_INVENTORY,
  INITIAL_ORDERS,
  INITIAL_REMINDERS,
  INITIAL_USERS,
  AVAILABLE_LOCATIONS,
} from '../data/mockData';

interface AvailabilityResult {
  pharmacy: Pharmacy;
  inventoryItem: PharmacyInventoryItem;
  price: number;
  stockQuantity: number;
  isAvailable: boolean;
  distanceKm: number;
}

interface AppContextType {
  medicines: Medicine[];
  pharmacies: Pharmacy[];
  inventory: PharmacyInventoryItem[];
  cart: CartItem[];
  orders: Order[];
  reminders: MedicineReminder[];
  recentSearches: RecentSearch[];
  favoritePharmacyIds: string[];
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  activePharmacyId: string;
  setActivePharmacyId: (id: string) => void;

  // Authentication & Users
  currentUser: User | null;
  users: User[];
  registerUser: (data: RegisterUserData) => { success: boolean; message: string; user?: User };
  loginUser: (email: string, password: string) => { success: boolean; message: string; user?: User };
  logoutUser: () => void;
  updateUserProfile: (data: Partial<User>) => void;
  deleteUserAccount: () => void;
  
  // Cart
  addToCart: (medicine: Medicine, pharmacy: Pharmacy, quantity?: number) => void;
  removeFromCart: (medicineId: string, pharmacyId: string) => void;
  updateCartQuantity: (medicineId: string, pharmacyId: string, quantity: number) => void;
  clearCart: () => void;
  getCartItemCount: () => number;
  getCartSubtotal: () => number;
  getCartTotal: () => number;
  
  // Orders
  placeOrder: (data: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    deliveryType: DeliveryType;
    specialInstructions?: string;
    paymentMethod: string;
    pharmacyId?: string;
  }) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string) => void;

  // Reminders
  addReminder: (reminder: Omit<MedicineReminder, 'id' | 'takenHistory'>) => void;
  updateReminder: (id: string, reminder: Partial<MedicineReminder>) => void;
  deleteReminder: (id: string) => void;
  toggleReminder: (id: string) => void;
  markReminderTaken: (id: string) => void;

  // Pharmacy Inventory Admin
  updateInventoryItem: (pharmacyId: string, medicineId: string, updates: { stockQuantity?: number; price?: number; isAvailable?: boolean }) => void;
  addMedicine: (medicineData: Omit<Medicine, 'id'>, initialStock: { pharmacyId: string; stockQuantity: number; price: number }[]) => Medicine;
  togglePharmacyOpenStatus: (pharmacyId: string) => void;

  // Favorites & Searches
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  toggleFavoritePharmacy: (pharmacyId: string) => void;
  isFavoritePharmacy: (pharmacyId: string) => boolean;

  // Lookup helpers
  getMedicineAvailability: (medicineId: string) => AvailabilityResult[];
  getPharmacyInventory: (pharmacyId: string) => { item: PharmacyInventoryItem; medicine: Medicine }[];
  getMedicineById: (id: string) => Medicine | undefined;
  getPharmacyById: (id: string) => Pharmacy | undefined;
  
  // Toast notifications
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'error' | 'info' | 'warning', duration?: number) => void;
  dismissToast: (id: string) => void;

  // Reset to initial mock data
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'quickmed_users_v1',
  CURRENT_USER: 'quickmed_current_user_v1',
  MEDICINES: 'quickmed_medicines_v1',
  PHARMACIES: 'quickmed_pharmacies_v1',
  INVENTORY: 'quickmed_inventory_v1',
  CART: 'quickmed_cart_v1',
  ORDERS: 'quickmed_orders_v1',
  REMINDERS: 'quickmed_reminders_v1',
  SEARCHES: 'quickmed_searches_v1',
  FAVORITES: 'quickmed_favorites_v1',
  LOCATION: 'quickmed_location_v1',
  ACTIVE_PHARMACY: 'quickmed_active_pharmacy_v1',
};


export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load or Initialize State
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USERS);
      return saved ? JSON.parse(saved) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default to Alex Morgan for demo/quick access
    } catch {
      return INITIAL_USERS[0];
    }
  });

  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MEDICINES);
      return saved ? JSON.parse(saved) : INITIAL_MEDICINES;
    } catch {
      return INITIAL_MEDICINES;
    }
  });

  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PHARMACIES);
      return saved ? JSON.parse(saved) : INITIAL_PHARMACIES;
    } catch {
      return INITIAL_PHARMACIES;
    }
  });

  const [inventory, setInventory] = useState<PharmacyInventoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INVENTORY);
      return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
    } catch {
      return INITIAL_INVENTORY;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [reminders, setReminders] = useState<MedicineReminder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REMINDERS);
      return saved ? JSON.parse(saved) : INITIAL_REMINDERS;
    } catch {
      return INITIAL_REMINDERS;
    }
  });

  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SEARCHES);
      return saved ? JSON.parse(saved) : [
        { id: 's-1', query: 'Paracetamol', location: 'Downtown', timestamp: new Date(Date.now() - 3600000).toISOString() },
        { id: 's-2', query: 'Amoxicillin', location: 'Downtown', timestamp: new Date(Date.now() - 7200000).toISOString() },
        { id: 's-3', query: 'Omeprazole', location: 'West End', timestamp: new Date(Date.now() - 86400000).toISOString() }
      ];
    } catch {
      return [];
    }
  });

  const [favoritePharmacyIds, setFavoritePharmacyIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : ['pharm-1', 'pharm-2'];
    } catch {
      return ['pharm-1', 'pharm-2'];
    }
  });

  const [selectedLocation, setSelectedLocation] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LOCATION) || AVAILABLE_LOCATIONS[0];
    } catch {
      return AVAILABLE_LOCATIONS[0];
    }
  });

  const [activePharmacyId, setActivePharmacyId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_PHARMACY) || 'pharm-1';
    } catch {
      return 'pharm-1';
    }
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync state changes to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEDICINES, JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PHARMACIES, JSON.stringify(pharmacies));
  }, [pharmacies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SEARCHES, JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favoritePharmacyIds));
  }, [favoritePharmacyIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOCATION, selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PHARMACY, activePharmacyId);
  }, [activePharmacyId]);

  // Toast Helper
  const showToast = (
    title: string,
    message: string,
    type: 'success' | 'error' | 'info' | 'warning' = 'info',
    duration = 4000
  ) => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type, duration }]);
    if (duration > 0) {
      setTimeout(() => {
        dismissToast(id);
      }, duration);
    }
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Lookup Helpers
  const getMedicineById = (id: string) => medicines.find((m) => m.id === id);
  const getPharmacyById = (id: string) => pharmacies.find((p) => p.id === id);

  const getMedicineAvailability = (medicineId: string): AvailabilityResult[] => {
    const matchingInv = inventory.filter((item) => item.medicineId === medicineId);
    const results: AvailabilityResult[] = [];

    matchingInv.forEach((invItem) => {
      const pharmacy = pharmacies.find((p) => p.id === invItem.pharmacyId);
      if (pharmacy) {
        results.push({
          pharmacy,
          inventoryItem: invItem,
          price: invItem.price,
          stockQuantity: invItem.stockQuantity,
          isAvailable: invItem.isAvailable && invItem.stockQuantity > 0,
          distanceKm: pharmacy.distanceKm,
        });
      }
    });

    // Sort by available first, then nearest distance
    return results.sort((a, b) => {
      if (a.isAvailable === b.isAvailable) {
        return a.distanceKm - b.distanceKm;
      }
      return a.isAvailable ? -1 : 1;
    });
  };

  const getPharmacyInventory = (pharmacyId: string) => {
    const matchingInv = inventory.filter((item) => item.pharmacyId === pharmacyId);
    return matchingInv
      .map((item) => {
        const medicine = medicines.find((m) => m.id === item.medicineId);
        return medicine ? { item, medicine } : null;
      })
      .filter((entry): entry is { item: PharmacyInventoryItem; medicine: Medicine } => entry !== null);
  };

  // Cart Operations
  const addToCart = (medicine: Medicine, pharmacy: Pharmacy, quantity = 1) => {
    // Determine the inventory price for this medicine at this pharmacy
    const invItem = inventory.find(
      (inv) => inv.medicineId === medicine.id && inv.pharmacyId === pharmacy.id
    );
    const unitPrice = invItem ? invItem.price : medicine.referencePrice;
    const maxStock = invItem ? invItem.stockQuantity : 10;

    if (maxStock <= 0 || (invItem && !invItem.isAvailable)) {
      showToast('Out of Stock', `${medicine.name} is currently out of stock at ${pharmacy.name}.`, 'error');
      return;
    }

    setCart((prevCart) => {
      // Check if item already exists in cart from this pharmacy
      const existingIndex = prevCart.findIndex(
        (item) => item.medicine.id === medicine.id && item.pharmacy.id === pharmacy.id
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        const newQty = Math.min(updated[existingIndex].quantity + quantity, maxStock);
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          unitPrice,
        };
        showToast('Cart Updated', `Updated quantity of ${medicine.name} to ${newQty}.`, 'success');
        return updated;
      } else {
        showToast('Added to Cart', `${medicine.name} from ${pharmacy.name} added to cart.`, 'success');
        return [...prevCart, { medicine, pharmacy, quantity: Math.min(quantity, maxStock), unitPrice }];
      }
    });
  };

  const removeFromCart = (medicineId: string, pharmacyId: string) => {
    setCart((prev) => prev.filter((item) => !(item.medicine.id === medicineId && item.pharmacy.id === pharmacyId)));
    showToast('Item Removed', 'Item removed from your cart.', 'info');
  };

  const updateCartQuantity = (medicineId: string, pharmacyId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(medicineId, pharmacyId);
      return;
    }
    const invItem = inventory.find((inv) => inv.medicineId === medicineId && inv.pharmacyId === pharmacyId);
    const maxStock = invItem ? invItem.stockQuantity : 99;
    const safeQty = Math.min(quantity, maxStock);

    setCart((prev) =>
      prev.map((item) => {
        if (item.medicine.id === medicineId && item.pharmacy.id === pharmacyId) {
          return { ...item, quantity: safeQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const getCartItemCount = () => cart.reduce((total, item) => total + item.quantity, 0);

  const getCartSubtotal = () => cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0);

  const getCartTotal = () => {
    const subtotal = getCartSubtotal();
    if (subtotal === 0) return 0;
    // Compute max delivery fee among selected pharmacies
    const pharmacyIds = Array.from(new Set(cart.map((item) => item.pharmacy.id)));
    const deliveryFees = pharmacyIds.map((id) => {
      const p = pharmacies.find((pharm) => pharm.id === id);
      return p?.deliveryFee || 2.0;
    });
    const maxDeliveryFee = deliveryFees.length > 0 ? Math.max(...deliveryFees) : 0;
    return subtotal + maxDeliveryFee;
  };

  // Orders
  const placeOrder = (data: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    deliveryType: DeliveryType;
    specialInstructions?: string;
    paymentMethod: string;
    pharmacyId?: string;
  }): Order | null => {
    if (cart.length === 0) {
      showToast('Empty Cart', 'Please add medicines to your cart first.', 'error');
      return null;
    }

    // Identify primary pharmacy for the order
    const primaryPharmacyId = data.pharmacyId || cart[0].pharmacy.id;
    const primaryPharmacy = pharmacies.find((p) => p.id === primaryPharmacyId) || cart[0].pharmacy;

    // Filter cart items for this pharmacy if multiple, or group
    const orderItems = cart.filter((item) => item.pharmacy.id === primaryPharmacyId);
    const subtotal = orderItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
    const deliveryFee = data.deliveryType === 'delivery' ? primaryPharmacy.deliveryFee : 0;
    const totalAmount = subtotal + deliveryFee;

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderNumber: 'QM-' + Math.floor(10000 + Math.random() * 90000),
      items: orderItems,
      pharmacyId: primaryPharmacy.id,
      pharmacyName: primaryPharmacy.name,
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      deliveryAddress: data.deliveryType === 'delivery' ? data.deliveryAddress : `Self-Pickup at ${primaryPharmacy.name}`,
      deliveryType: data.deliveryType,
      specialInstructions: data.specialInstructions,
      subtotal,
      deliveryFee,
      totalAmount,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: data.deliveryType === 'delivery' ? `${primaryPharmacy.minDeliveryMinutes} mins` : 'Ready in 15 mins',
      paymentMethod: data.paymentMethod,
    };

    // Deduct stock from inventory
    setInventory((prevInv) =>
      prevInv.map((inv) => {
        const matchingCartItem = orderItems.find(
          (ci) => ci.medicine.id === inv.medicineId && inv.pharmacyId === primaryPharmacy.id
        );
        if (matchingCartItem) {
          const newQty = Math.max(0, inv.stockQuantity - matchingCartItem.quantity);
          return {
            ...inv,
            stockQuantity: newQty,
            isAvailable: newQty > 0,
            lastUpdated: new Date().toISOString(),
          };
        }
        return inv;
      })
    );

    // Save order
    setOrders((prev) => [newOrder, ...prev]);

    // Remove ordered items from cart
    setCart((prev) => prev.filter((item) => item.pharmacy.id !== primaryPharmacyId));

    showToast('Order Placed Successfully!', `Order ${newOrder.orderNumber} sent to ${primaryPharmacy.name}.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return { ...order, status };
        }
        return order;
      })
    );
    showToast('Order Status Updated', `Order status changed to "${status}".`, 'info');
  };

  const cancelOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'Cancelled');
  };

  // Reminders
  const addReminder = (reminderData: Omit<MedicineReminder, 'id' | 'takenHistory'>) => {
    const newReminder: MedicineReminder = {
      ...reminderData,
      id: 'rem-' + Date.now(),
      takenHistory: [],
    };
    setReminders((prev) => [newReminder, ...prev]);
    showToast('Reminder Created', `Alarm set for ${reminderData.medicineName} at ${reminderData.reminderTime}.`, 'success');
  };

  const updateReminder = (id: string, updated: Partial<MedicineReminder>) => {
    setReminders((prev) =>
      prev.map((rem) => (rem.id === id ? { ...rem, ...updated } : rem))
    );
    showToast('Reminder Updated', 'Medicine reminder updated successfully.', 'success');
  };

  const deleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((rem) => rem.id !== id));
    showToast('Reminder Deleted', 'Reminder removed.', 'info');
  };

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((rem) => {
        if (rem.id === id) {
          const nextState = !rem.isActive;
          showToast(
            nextState ? 'Reminder Enabled' : 'Reminder Paused',
            `Reminder for ${rem.medicineName} is now ${nextState ? 'active' : 'paused'}.`,
            'info'
          );
          return { ...rem, isActive: nextState };
        }
        return rem;
      })
    );
  };

  const markReminderTaken = (id: string) => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setReminders((prev) =>
      prev.map((rem) => {
        if (rem.id === id) {
          const takenHistory = rem.takenHistory || [];
          return {
            ...rem,
            lastTakenDate: todayStr,
            takenHistory: [{ date: todayStr, time: timeStr }, ...takenHistory.slice(0, 15)],
          };
        }
        return rem;
      })
    );
    showToast('Logged Dose Taken', 'Great job! Your medicine intake has been logged.', 'success');
  };

  // Pharmacy Inventory Management
  const updateInventoryItem = (
    pharmacyId: string,
    medicineId: string,
    updates: { stockQuantity?: number; price?: number; isAvailable?: boolean }
  ) => {
    setInventory((prev) => {
      const existing = prev.find((i) => i.pharmacyId === pharmacyId && i.medicineId === medicineId);
      if (existing) {
        return prev.map((item) => {
          if (item.pharmacyId === pharmacyId && item.medicineId === medicineId) {
            const nextStock = updates.stockQuantity !== undefined ? updates.stockQuantity : item.stockQuantity;
            const nextPrice = updates.price !== undefined ? updates.price : item.price;
            const nextAvailable =
              updates.isAvailable !== undefined ? updates.isAvailable : nextStock > 0;
            return {
              ...item,
              stockQuantity: nextStock,
              price: nextPrice,
              isAvailable: nextAvailable,
              lastUpdated: new Date().toISOString(),
            };
          }
          return item;
        });
      } else {
        // Create new inventory mapping
        const newItem: PharmacyInventoryItem = {
          id: 'inv-' + Date.now(),
          pharmacyId,
          medicineId,
          price: updates.price || 5.0,
          stockQuantity: updates.stockQuantity || 10,
          isAvailable: updates.isAvailable !== undefined ? updates.isAvailable : true,
          lastUpdated: new Date().toISOString(),
        };
        return [...prev, newItem];
      }
    });
    showToast('Inventory Updated', 'Stock details have been updated and synced to medicine search.', 'success');
  };

  const addMedicine = (
    medicineData: Omit<Medicine, 'id'>,
    initialStock: { pharmacyId: string; stockQuantity: number; price: number }[]
  ): Medicine => {
    const newMed: Medicine = {
      ...medicineData,
      id: 'med-' + Date.now(),
      imageColor: 'from-teal-500 to-blue-600',
    };

    setMedicines((prev) => [newMed, ...prev]);

    // Create inventory entries for pharmacies
    const newInvItems: PharmacyInventoryItem[] = initialStock.map((stock, idx) => ({
      id: `inv-${Date.now()}-${idx}`,
      pharmacyId: stock.pharmacyId,
      medicineId: newMed.id,
      price: stock.price,
      stockQuantity: stock.stockQuantity,
      isAvailable: stock.stockQuantity > 0,
      lastUpdated: new Date().toISOString(),
    }));

    setInventory((prev) => [...prev, ...newInvItems]);
    showToast('New Medicine Added', `${newMed.name} is now in the catalog and available to search.`, 'success');
    return newMed;
  };

  const togglePharmacyOpenStatus = (pharmacyId: string) => {
    setPharmacies((prev) =>
      prev.map((pharm) => {
        if (pharm.id === pharmacyId) {
          const nextOpen = !pharm.isOpen;
          showToast(
            nextOpen ? 'Pharmacy Open' : 'Pharmacy Closed',
            `${pharm.name} is now marked as ${nextOpen ? 'Open' : 'Closed'}.`,
            'info'
          );
          return { ...pharm, isOpen: nextOpen };
        }
        return pharm;
      })
    );
  };

  // Recent Searches & Favorites
  const addRecentSearch = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.query.toLowerCase() !== trimmed.toLowerCase());
      const newEntry: RecentSearch = {
        id: 's-' + Date.now(),
        query: trimmed,
        location: selectedLocation,
        timestamp: new Date().toISOString(),
      };
      return [newEntry, ...filtered].slice(0, 8);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    showToast('Searches Cleared', 'Recent search history cleared.', 'info');
  };

  const toggleFavoritePharmacy = (pharmacyId: string) => {
    setFavoritePharmacyIds((prev) => {
      const isFav = prev.includes(pharmacyId);
      const pharm = pharmacies.find((p) => p.id === pharmacyId);
      const name = pharm ? pharm.name : 'Pharmacy';
      if (isFav) {
        showToast('Removed Favorite', `${name} removed from saved pharmacies.`, 'info');
        return prev.filter((id) => id !== pharmacyId);
      } else {
        showToast('Saved Favorite', `${name} added to saved pharmacies.`, 'success');
        return [...prev, pharmacyId];
      }
    });
  };

  const isFavoritePharmacy = (pharmacyId: string) => favoritePharmacyIds.includes(pharmacyId);

  // Authentication Methods
  const registerUser = (data: RegisterUserData): { success: boolean; message: string; user?: User } => {
    const existing = users.find((u) => u.email.toLowerCase() === data.email.trim().toLowerCase());
    if (existing) {
      showToast('Registration Error', 'An account with this email already exists.', 'error');
      return { success: false, message: 'An account with this email already exists.' };
    }

    if (!data.name.trim() || !data.email.trim() || !data.password || data.password.length < 6) {
      showToast('Validation Error', 'Please provide valid information with at least 6 characters password.', 'error');
      return { success: false, message: 'Invalid data or password too short.' };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      password: data.password,
      role: data.role || 'patient',
      primaryAddress: data.primaryAddress.trim(),
      area: data.area || selectedLocation,
      city: data.city || 'Metro City',
      emergencyContact: data.emergencyContact || '',
      bloodGroup: data.bloodGroup || '',
      allergies: data.allergies || [],
      chronicConditions: data.chronicConditions || [],
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    if (newUser.area) {
      setSelectedLocation(newUser.area);
    }
    showToast('Registration Successful', `Welcome to QuickMed, ${newUser.name}! Your account is ready.`, 'success');
    return { success: true, message: 'Account created successfully', user: newUser };
  };

  const loginUser = (email: string, password: string): { success: boolean; message: string; user?: User } => {
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!foundUser) {
      showToast('Login Failed', 'No account found with this email address.', 'error');
      return { success: false, message: 'Account not found.' };
    }

    if (foundUser.password && foundUser.password !== password) {
      showToast('Login Failed', 'Incorrect password. Please verify and try again.', 'error');
      return { success: false, message: 'Incorrect password.' };
    }

    setCurrentUser(foundUser);
    if (foundUser.area) {
      setSelectedLocation(foundUser.area);
    }
    showToast('Welcome Back!', `Logged in successfully as ${foundUser.name}.`, 'success');
    return { success: true, message: 'Logged in successfully', user: foundUser };
  };

  const logoutUser = () => {
    const prevName = currentUser?.name || 'User';
    setCurrentUser(null);
    showToast('Logged Out', `You have safely logged out. Goodbye, ${prevName}!`, 'info');
  };

  const updateUserProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    if (data.area) {
      setSelectedLocation(data.area);
    }
    showToast('Profile Updated', 'Your profile details have been saved successfully.', 'success');
  };

  const deleteUserAccount = () => {
    if (!currentUser) return;
    const idToDelete = currentUser.id;
    const userName = currentUser.name;
    setUsers((prev) => prev.filter((u) => u.id !== idToDelete));
    setCurrentUser(null);
    showToast('Account Deleted', `Account for ${userName} has been permanently deleted.`, 'warning');
  };

  const resetAllData = () => {
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setMedicines(INITIAL_MEDICINES);
    setPharmacies(INITIAL_PHARMACIES);
    setInventory(INITIAL_INVENTORY);
    setCart([]);
    setOrders(INITIAL_ORDERS);
    setReminders(INITIAL_REMINDERS);
    setFavoritePharmacyIds(['pharm-1', 'pharm-2']);
    setSelectedLocation(AVAILABLE_LOCATIONS[0]);
    localStorage.clear();
    showToast('Reset Complete', 'Demo data and users have been reset to defaults.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        registerUser,
        loginUser,
        logoutUser,
        updateUserProfile,
        deleteUserAccount,
        medicines,
        pharmacies,
        inventory,
        cart,
        orders,
        reminders,
        recentSearches,
        favoritePharmacyIds,
        selectedLocation,
        setSelectedLocation,
        activePharmacyId,
        setActivePharmacyId,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartItemCount,
        getCartSubtotal,
        getCartTotal,
        placeOrder,
        updateOrderStatus,
        cancelOrder,
        addReminder,
        updateReminder,
        deleteReminder,
        toggleReminder,
        markReminderTaken,
        updateInventoryItem,
        addMedicine,
        togglePharmacyOpenStatus,
        addRecentSearch,
        clearRecentSearches,
        toggleFavoritePharmacy,
        isFavoritePharmacy,
        getMedicineAvailability,
        getPharmacyInventory,
        getMedicineById,
        getPharmacyById,
        toasts,
        showToast,
        dismissToast,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
