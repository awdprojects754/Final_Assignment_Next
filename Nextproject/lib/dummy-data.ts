export const stats = {
  revenue: 12540.89,
  revenueChange: 12.5,
  totalOrders: 324,
  ordersChange: 8.2,
  lowStockItems: 9,
  staffOnDuty: 12,
  averageOrderValue: 45.23,
  customerSatisfaction: 94,
  satisfactionChange: 3.1,
  totalCustomers: 892,
  customersChange: 15.3,
  tableOccupancy: 78,
  occupancyChange: 5.4
};

export const inventory = [
  { id: 1, item: "Tomatoes", quantity: 10, threshold: 5, status: "Healthy", unit: "kg" },
  { id: 2, item: "Cheese", quantity: 2, threshold: 5, status: "Low Stock", unit: "kg" },
  { id: 3, item: "Olive Oil", quantity: 1, threshold: 3, status: "Low Stock", unit: "liters" },
];

export const marketingCampaigns = [
  { id: 1, name: "Summer Sale", channel: "Email", reach: "5,000", conversion: "200" },
  { id: 2, name: "Holiday Promo", channel: "Social Media", reach: "12,000", conversion: "800" },
  { id: 3, name: "New Year Blast", channel: "Email", reach: "8,000", conversion: "400" },
];

export const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 12.99,
    cost: 6.5,           cost: 6.5,
    profit: 12.99 - 6.5,     profit: 12.99 - 6.5,
    status: "Active",
  },
  {
    id: 2,
    name: "Veggie Burger",
    category: "Burger",
    price: 9.99,
    cost: 5.0,
    profit: 9.99 - 5.0,
    status: "Inactive",
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "Salad",
    price: 7.99,
    cost: 3.5,
    profit: 7.99 - 3.5,
    status: "Active",
  },
  {
    id: 4,
    name: "Pasta Alfredo",
    category: "Pasta",
    price: 11.99,
    cost: 5.5,
    profit: 11.99 - 5.5,
    status: "Active",
  },
];

export const orders = [
  { id: 1, table: "T12", items: "Steak, Salad, Wine", total: 86.50, time: "2 min ago", status: "pending" },
  { id: 2, table: "T05", items: "Pasta, Garlic Bread", total: 34.20, time: "5 min ago", status: "served" },
  { id: 3, table: "T08", items: "Burger, Fries, Coke", total: 28.75, time: "10 min ago", status: "preparing" },
  { id: 4, table: "T03", items: "Sushi Platter, Sake", total: 64.90, time: "15 min ago", status: "paid" },
  { id: 5, table: "T15", items: "Pizza, Salad, Beer", total: 42.30, time: "20 min ago", status: "served" },
  { id: 6, table: "T09", items: "Seafood Platter, Wine", total: 98.45, time: "25 min ago", status: "preparing" },
  { id: 7, table: "T07", items: "Vegan Bowl, Smoothie", total: 32.75, time: "30 min ago", status: "pending" },
  { id: 8, table: "T11", items: "Ribs, Coleslaw, Beer", total: 56.80, time: "35 min ago", status: "paid" },
];

export const salesData = [
  { day: "Mon", revenue: 8450, orders: 128, avgValue: 66.02 },
  { day: "Tue", revenue: 9230, orders: 145, avgValue: 63.66 },
  { day: "Wed", revenue: 10120, orders: 162, avgValue: 62.47 },
  { day: "Thu", revenue: 11240, orders: 178, avgValue: 63.15 },
  { day: "Fri", revenue: 15480, orders: 225, avgValue: 68.80 },
  { day: "Sat", revenue: 16890, orders: 248, avgValue: 68.10 },
  { day: "Sun", revenue: 12540, orders: 189, avgValue: 66.35 },
];

export const popularItems = [
  { name: "Signature Steak", orders: 156, revenue: 9340, category: "Main" },
  { name: "Truffle Pasta", orders: 134, revenue: 6700, category: "Main" },
  { name: "Caesar Salad", orders: 289, revenue: 4335, category: "Appetizer" },
  { name: "Seafood Platter", orders: 98, revenue: 8820, category: "Main" },
  { name: "Craft Burger", orders: 167, revenue: 5845, category: "Main" },
  { name: "Chocolate Lava", orders: 123, revenue: 1845, category: "Dessert" },
];

export const reservations = [
  {
    id: 1,
    name: "John Doe",
    guests: 4,
    time: "7:00 PM",
    date: "2026-01-05",
    table: 3,
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Jane Smith",
    guests: 2,
    time: "6:30 PM",
    date: "2026-01-06",
    table: 1,
    status: "Pending",
  },
  {
    id: 3,
    name: "Mike Johnson",
    guests: 5,
    time: "8:00 PM",
    date: "2026-01-07",
    table: 5,
    status: "Cancelled",
  },
  {
    id: 4,
    name: "Emily Brown",
    guests: 3,
    time: "7:45 PM",
    date: "2026-01-05",
    table: 2,
    status: "Confirmed",
  },
];

export const staff = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Chef",
    shift: "Morning",
    performance: "Excellent",
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Waiter",
    shift: "Evening",
    performance: "Good",
  },
  {
    id: 3,
    name: "Catherine Lee",
    role: "Manager",
    shift: "Morning",
    performance: "Excellent",
  },
  {
    id: 4,
    name: "David Brown",
    role: "Bartender",
    shift: "Evening",
    performance: "Average",
  },
];

export const staffOnDuty = [
  { id: 1, name: "Alex Turner", role: "Head Chef", status: "active", shift: "Evening" },
  { id: 2, name: "Maria Garcia", role: "Sous Chef", status: "active", shift: "Evening" },
  { id: 3, name: "James Wilson", role: "Waiter", status: "on break", shift: "Evening" },
  { id: 4, name: "Lisa Wong", role: "Bartender", status: "active", shift: "Evening" },
  { id: 5, name: "Tom Harris", role: "Waiter", status: "active", shift: "Evening" },
  { id: 6, name: "Sarah Miller", role: "Hostess", status: "active", shift: "Evening" },
];

export const lowStockItems = [
  { id: 1, name: "Truffle Oil", current: 3, min: 10, category: "Pantry", urgency: "high" },
  { id: 2, name: "Saffron", current: 5, min: 15, category: "Spices", urgency: "high" },
  { id: 3, name: "Wagyu Beef", current: 8, min: 20, category: "Meat", urgency: "medium" },
  { id: 4, name: "Bluefin Tuna", current: 2, min: 10, category: "Seafood", urgency: "high" },
  { id: 5, name: "Truffle", current: 7, min: 15, category: "Pantry", urgency: "medium" },
];

export const tableStatus = [
  { id: 1, number: "T01", status: "occupied", guests: 4, time: "45 min" },
  { id: 2, number: "T02", status: "available", guests: 0, time: "-" },
  { id: 3, number: "T03", status: "reserved", guests: 3, time: "7:30 PM" },
  { id: 4, number: "T04", status: "occupied", guests: 2, time: "30 min" },
  { id: 5, number: "T05", status: "needs_cleaning", guests: 0, time: "-" },
  { id: 6, number: "T06", status: "available", guests: 0, time: "-" },
  { id: 7, number: "T07", status: "occupied", guests: 6, time: "55 min" },
  { id: 8, number: "T08", status: "reserved", guests: 4, time: "8:00 PM" },
];