export type MedicineCategory =
  | 'All'
  | 'Pain & Fever'
  | 'Antibiotics'
  | 'Gastrointestinal'
  | 'Allergy & Respiratory'
  | 'Cardiovascular'
  | 'Diabetes'
  | 'Vitamins & Supplements'
  | 'First Aid & Topicals';

export type MedicineForm =
  | 'Tablet'
  | 'Capsule'
  | 'Syrup'
  | 'Drops'
  | 'Inhaler'
  | 'Ointment'
  | 'Injection'
  | 'Powder';

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  brand: string;
  category: MedicineCategory;
  form: MedicineForm;
  dosage: string; // e.g. "500mg", "10ml", "100mcg"
  packageSize: string; // e.g. "Strip of 10 tablets", "100ml bottle"
  referencePrice: number; // Base price in $
  description: string;
  usageInfo: string;
  sideEffects?: string;
  storageInfo?: string;
  prescriptionRequired: boolean;
  manufacturer: string;
  imageColor?: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  area: string;
  city: string;
  phone: string;
  email: string;
  distanceKm: number; // e.g. 0.8
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  openingHours: string; // e.g. "8:00 AM - 10:00 PM"
  is24Hours: boolean;
  deliveryAvailable: boolean;
  deliveryFee: number;
  minDeliveryMinutes: number;
  latitude: number;
  longitude: number;
}

export interface PharmacyInventoryItem {
  id: string;
  pharmacyId: string;
  medicineId: string;
  price: number;
  stockQuantity: number;
  isAvailable: boolean;
  lastUpdated: string;
}

export interface CartItem {
  medicine: Medicine;
  pharmacy: Pharmacy;
  quantity: number;
  unitPrice: number;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type DeliveryType = 'delivery' | 'pickup';

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  pharmacyId: string;
  pharmacyName: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryType: DeliveryType;
  specialInstructions?: string;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDeliveryTime: string;
  paymentMethod: string;
}

export type ReminderFrequency =
  | 'Once daily'
  | 'Twice daily'
  | 'Three times daily'
  | 'Every 8 hours'
  | 'Every 12 hours'
  | 'As needed'
  | 'Weekly';

export type FoodTiming =
  | 'Before food'
  | 'After food'
  | 'With food'
  | 'Anytime / Empty stomach';

export interface MedicineReminder {
  id: string;
  medicineName: string;
  dosage: string;
  reminderTime: string; // "08:00"
  secondaryTime?: string; // "20:00" for twice daily
  frequency: ReminderFrequency;
  foodTiming: FoodTiming;
  notes?: string;
  isActive: boolean;
  startDate: string;
  lastTakenDate?: string;
  takenHistory?: { date: string; time: string }[];
}

export interface RecentSearch {
  id: string;
  query: string;
  location: string;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: 'patient' | 'pharmacy_owner' | 'admin';
  primaryAddress: string;
  area: string;
  city: string;
  emergencyContact?: string;
  bloodGroup?: string;
  allergies?: string[];
  chronicConditions?: string[];
  pharmacyId?: string; // If role is pharmacy_owner
  createdAt: string;
}

export interface RegisterUserData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role?: 'patient' | 'pharmacy_owner';
  primaryAddress: string;
  area: string;
  city?: string;
  emergencyContact?: string;
  bloodGroup?: string;
  allergies?: string[];
  chronicConditions?: string[];
  pharmacyName?: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  duration?: number;
}

