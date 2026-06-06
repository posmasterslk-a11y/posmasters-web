import { defineEventHandler } from 'h3'

// Pre-defined detailed list of active software models at POS Masters
const softwareModelsDb = [
  {
    id: 'retail-pos',
    name: 'RetailPos',
    count: 450,
    priceMonthly: 4800,
    priceAnnually: 49000,
    iconName: 'Store',
    description: 'Complete retail management solution with advanced inventory, billing, cashbook, and customer ledger tools.',
    features: ['Real-time Stock Tracking', 'Multi-payment Options', 'Cheque & Cashbook', 'SMS to Customer', 'Sales Reports']
  },
  {
    id: 'cloud-cell',
    name: 'CloudCell',
    count: 220,
    priceMonthly: 4800,
    priceAnnually: 49000,
    iconName: 'Smartphone',
    description: 'Specialized mobile phone & computer shop POS with IMEI tracking, repair job tracking, and warranty modules.',
    features: ['IMEI/Serial Tracking', 'Repair Job Sheets', 'Warranty Status Alerts', 'Spare Parts Inventory', 'Rep Rep Commission']
  },
  {
    id: 'cloud-chef',
    name: 'CloudChef',
    count: 180,
    priceMonthly: 4800,
    priceAnnually: 49000,
    iconName: 'UtensilsCrossed',
    description: 'Advanced restaurant POS featuring table layouts, live KOT/BOT orders, bill splitting, and ingredient tracking.',
    features: ['Interactive Table Grid', 'Kitchen & Bar Displays', 'Recipe Management', 'Waiter Tablet Integration', 'Delivery Partner Sync']
  },
  {
    id: 'dmis',
    name: 'DMIS',
    count: 140,
    priceMonthly: 8500,
    priceAnnually: 90000,
    iconName: 'Truck',
    description: 'Distribution Management Information System for bulk agencies with route loading, vehicle stock, and rep tracking.',
    features: ['Route & rep allocation', 'Vehicle stock loading/unloading', 'Wholesale credit accounts', 'Rep mobile app sync', 'Route optimization']
  },
  {
    id: 'pawning-master',
    name: 'PawningMaster',
    count: 95,
    priceMonthly: 12500,
    priceAnnually: 130000,
    iconName: 'Gem',
    description: 'Comprehensive pawn shop system with accurate gold valuation, interest calculations, loan cards, and redemption.',
    features: ['Gold purity & weight valuation', 'Flexible interest algorithms', 'Reminders & auction notices', 'Pawn ledger sheets', 'Partial payment tracking']
  },
  {
    id: 'wine-master',
    name: 'WineMaster',
    count: 110,
    priceMonthly: 8500,
    priceAnnually: 90000,
    iconName: 'Wine',
    description: 'Specialized bar & wine store POS featuring empty bottle deposits, Excise report formats, and quick barcode sales.',
    features: ['Excise layout reports', 'Empty bottle management', 'Supplier tracking', 'Fast POS cashier desk', 'Multi-counter support']
  },
  {
    id: 'laundry-master',
    name: 'LaundryMaster',
    count: 75,
    priceMonthly: 4800,
    priceAnnually: 49000,
    iconName: 'Waves',
    description: 'Laundry business management software tracking garments from pickup, sorting, washing, to ironing and delivery.',
    features: ['Garment tag printing', 'Washing stage alerts', 'Delivery scheduling', 'SMS pickup notices', 'Customer loyalty program']
  },
  {
    id: 'auto-plus',
    name: 'Auto+',
    count: 125,
    priceMonthly: 8500,
    priceAnnually: 90000,
    iconName: 'Car',
    description: 'Garage and auto service center system managing job cards, technician commissions, vehicle history, and service history.',
    features: ['Job card creator', 'Technician labor commission', 'Vehicle plate records', 'Service alerts & schedules', 'Detailed quotation formats']
  }
]

export default defineEventHandler(() => {
  // Aggregate calculations
  const totalInstallations = softwareModelsDb.reduce((sum, model) => sum + model.count, 0)
  const totalModels = softwareModelsDb.length

  return {
    totalInstallations,
    totalModels,
    models: softwareModelsDb
  }
})
