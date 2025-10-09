// Dummy billing data for Patient Portal
export const billingInvoices = [
  {
    id: 1,
    invoiceNumber: 'INV-2024-001',
    date: '2024-01-10',
    dueDate: '2024-01-25',
    description: 'Consultation with Dr. Smith',
    department: 'Cardiology',
    doctor: 'Dr. Smith',
    amount: 500,
    status: 'Paid',
    paymentMethod: 'Credit Card',
    category: 'Consultation',
    insuranceClaimed: true,
    insuranceAmount: 400,
    patientAmount: 100,
    paidDate: '2024-01-12',
    breakdown: {
      consultation: 400,
      labTests: 0,
      pharmacy: 0,
      taxes: 50,
      discount: 0,
      total: 500
    }
  },
  {
    id: 2,
    invoiceNumber: 'INV-2024-002',
    date: '2024-01-15',
    dueDate: '2024-01-30',
    description: 'Lab Tests - CBC, Glucose, Lipid Panel',
    department: 'Laboratory',
    doctor: 'Dr. Johnson',
    amount: 300,
    status: 'Pending',
    paymentMethod: null,
    category: 'Laboratory',
    insuranceClaimed: false,
    insuranceAmount: 0,
    patientAmount: 300,
    paidDate: null,
    breakdown: {
      consultation: 0,
      labTests: 250,
      pharmacy: 0,
      taxes: 30,
      discount: 0,
      total: 300
    }
  },
  {
    id: 3,
    invoiceNumber: 'INV-2024-003',
    date: '2024-01-08',
    dueDate: '2024-01-23',
    description: 'Prescription - Metformin, Lisinopril',
    department: 'Pharmacy',
    doctor: 'Dr. Williams',
    amount: 45,
    status: 'Paid',
    paymentMethod: 'Insurance',
    category: 'Pharmacy',
    insuranceClaimed: true,
    insuranceAmount: 35,
    patientAmount: 10,
    paidDate: '2024-01-08',
    breakdown: {
      consultation: 0,
      labTests: 0,
      pharmacy: 40,
      taxes: 5,
      discount: 0,
      total: 45
    }
  },
  {
    id: 4,
    invoiceNumber: 'INV-2024-004',
    date: '2024-01-05',
    dueDate: '2024-01-20',
    description: 'Follow-up Consultation - Dr. Johnson',
    department: 'Internal Medicine',
    doctor: 'Dr. Johnson',
    amount: 350,
    status: 'Paid',
    paymentMethod: 'Credit Card',
    category: 'Consultation',
    insuranceClaimed: true,
    insuranceAmount: 280,
    patientAmount: 70,
    paidDate: '2024-01-07',
    breakdown: {
      consultation: 300,
      labTests: 0,
      pharmacy: 0,
      taxes: 35,
      discount: 0,
      total: 350
    }
  },
  {
    id: 5,
    invoiceNumber: 'INV-2024-005',
    date: '2024-01-20',
    dueDate: '2024-02-05',
    description: 'X-Ray - Chest',
    department: 'Radiology',
    doctor: 'Dr. Brown',
    amount: 150,
    status: 'Overdue',
    paymentMethod: null,
    category: 'Imaging',
    insuranceClaimed: false,
    insuranceAmount: 0,
    patientAmount: 150,
    paidDate: null,
    breakdown: {
      consultation: 0,
      labTests: 0,
      pharmacy: 0,
      taxes: 15,
      discount: 0,
      total: 150
    }
  },
  {
    id: 6,
    invoiceNumber: 'INV-2024-006',
    date: '2024-01-25',
    dueDate: '2024-02-10',
    description: 'Emergency Visit - Dr. Wilson',
    department: 'Emergency',
    doctor: 'Dr. Wilson',
    amount: 800,
    status: 'Pending',
    paymentMethod: null,
    category: 'Emergency',
    insuranceClaimed: true,
    insuranceAmount: 600,
    patientAmount: 200,
    paidDate: null,
    breakdown: {
      consultation: 600,
      labTests: 100,
      pharmacy: 50,
      taxes: 80,
      discount: 0,
      total: 800
    }
  },
  {
    id: 7,
    invoiceNumber: 'INV-2024-007',
    date: '2024-01-28',
    dueDate: '2024-02-13',
    description: 'Physical Therapy Session',
    department: 'Physiotherapy',
    doctor: 'Dr. Davis',
    amount: 120,
    status: 'Pending',
    paymentMethod: null,
    category: 'Therapy',
    insuranceClaimed: false,
    insuranceAmount: 0,
    patientAmount: 120,
    paidDate: null,
    breakdown: {
      consultation: 0,
      labTests: 0,
      pharmacy: 0,
      taxes: 12,
      discount: 0,
      total: 120
    }
  },
  {
    id: 8,
    invoiceNumber: 'INV-2024-008',
    date: '2024-01-30',
    dueDate: '2024-02-15',
    description: 'Dental Cleaning & Checkup',
    department: 'Dentistry',
    doctor: 'Dr. Miller',
    amount: 200,
    status: 'Paid',
    paymentMethod: 'UPI',
    category: 'Dental',
    insuranceClaimed: false,
    insuranceAmount: 0,
    patientAmount: 200,
    paidDate: '2024-02-01',
    breakdown: {
      consultation: 150,
      labTests: 0,
      pharmacy: 0,
      taxes: 20,
      discount: 0,
      total: 200
    }
  }
];

export const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Visa, Mastercard, American Express' },
  { id: 'upi', name: 'UPI Payment', icon: '📱', description: 'PhonePe, Google Pay, Paytm' },
  { id: 'netbanking', name: 'Net Banking', icon: '🏦', description: 'Direct bank transfer' },
  { id: 'wallet', name: 'Digital Wallet', icon: '💰', description: 'Paytm, Mobikwik, Freecharge' }
];

export const monthlyExpenses = [
  { month: 'Oct 2023', amount: 1200, category: 'Consultation' },
  { month: 'Nov 2023', amount: 800, category: 'Laboratory' },
  { month: 'Dec 2023', amount: 1500, category: 'Emergency' },
  { month: 'Jan 2024', amount: 2200, category: 'Mixed' },
  { month: 'Feb 2024', amount: 1800, category: 'Therapy' }
];

export const billingStats = {
  totalDue: 1370,
  lastPaymentDate: '2024-02-01',
  lifetimePaid: 1095,
  overdueAmount: 150,
  pendingAmount: 1220,
  totalInvoices: 8,
  paidInvoices: 4,
  pendingInvoices: 3,
  overdueInvoices: 1
};

export const departments = [
  'All Departments',
  'Cardiology',
  'Laboratory',
  'Pharmacy',
  'Internal Medicine',
  'Radiology',
  'Emergency',
  'Physiotherapy',
  'Dentistry'
];

export const statusOptions = [
  'All Status',
  'Paid',
  'Pending',
  'Overdue'
];

export const categories = [
  'All Categories',
  'Consultation',
  'Laboratory',
  'Pharmacy',
  'Imaging',
  'Emergency',
  'Therapy',
  'Dental'
];

