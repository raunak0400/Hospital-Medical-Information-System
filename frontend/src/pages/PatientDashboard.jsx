import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/auth';
import { appointmentAPI } from '../services/api';
import toast from 'react-hot-toast';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import './PatientDashboard.css';
import '../components/Profile/EnhancedProfileSection.css';
import '../components/Billing/BillingSection.css';
import AppointmentBookingModal from '../components/AppointmentBookingModal';
import PrescriptionModal from '../components/PrescriptionModal';
import LabResultsModal from '../components/LabResultsModal';
import LabResultsPage from '../components/LabResults/LabResultsPage';
import BillingModal from '../components/BillingModal';
import BillingSection from '../components/Billing/BillingSection';
import EnhancedProfileSection from '../components/Profile/EnhancedProfileSection';
import AppointmentsSection from '../components/Appointments/AppointmentsSection';
import NotificationCenter from '../components/NotificationCenter';

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Smith',
      date: '2024-01-25',
      time: '10:00 AM',
      reason: 'Regular checkup',
      urgency: 'normal',
      status: 'confirmed',
      type: 'consultation',
      duration: '30 minutes',
      location: 'Main Clinic',
      notes: 'Please bring your insurance card',
      createdAt: '2024-01-20T10:00:00Z'
    },
    {
      id: 2,
      doctor: 'Dr. Johnson',
      date: '2024-01-28',
      time: '02:30 PM',
      reason: 'Follow-up consultation',
      urgency: 'normal',
      status: 'pending',
      type: 'follow-up',
      duration: '20 minutes',
      location: 'Main Clinic',
      notes: 'Blood test results discussion',
      createdAt: '2024-01-22T14:30:00Z'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showLabResultsModal, setShowLabResultsModal] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  
  // Enhanced profile data with medical information
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
    address: user?.address || '',
    emergencyContact: '',
    bloodType: '',
    allergies: '',
    medicalConditions: '',
    currentMedications: '',
    insuranceProvider: '',
    insuranceNumber: '',
    preferredLanguage: 'English',
    gender: '',
    maritalStatus: ''
  });

  // Mock data for comprehensive dashboard
  const [healthMetrics, setHealthMetrics] = useState({
    bloodPressure: { systolic: 120, diastolic: 80, lastChecked: '2024-01-15' },
    heartRate: { rate: 72, lastChecked: '2024-01-15' },
    weight: { value: 70, unit: 'kg', lastChecked: '2024-01-15' },
    height: { value: 175, unit: 'cm' },
    bmi: 22.9,
    lastVisit: '2024-01-10',
    nextAppointment: '2024-02-15'
  });

  // Vitals Trend Data for Charts
  const [vitalsTrends, setVitalsTrends] = useState({
    bloodPressure: [
      { date: '2024-01-01', systolic: 125, diastolic: 82 },
      { date: '2024-01-05', systolic: 122, diastolic: 80 },
      { date: '2024-01-10', systolic: 120, diastolic: 78 },
      { date: '2024-01-15', systolic: 118, diastolic: 76 },
      { date: '2024-01-20', systolic: 120, diastolic: 80 }
    ],
    heartRate: [
      { date: '2024-01-01', rate: 75 },
      { date: '2024-01-05', rate: 73 },
      { date: '2024-01-10', rate: 72 },
      { date: '2024-01-15', rate: 70 },
      { date: '2024-01-20', rate: 72 }
    ],
    bloodSugar: [
      { date: '2024-01-01', fasting: 110, postMeal: 140 },
      { date: '2024-01-05', fasting: 108, postMeal: 135 },
      { date: '2024-01-10', fasting: 105, postMeal: 130 },
      { date: '2024-01-15', fasting: 102, postMeal: 125 },
      { date: '2024-01-20', fasting: 100, postMeal: 120 }
    ],
    bmi: [
      { date: '2024-01-01', bmi: 23.5 },
      { date: '2024-01-05', bmi: 23.2 },
      { date: '2024-01-10', bmi: 23.0 },
      { date: '2024-01-15', bmi: 22.8 },
      { date: '2024-01-20', bmi: 22.9 }
    ]
  });

  // Upcoming Tests/Reports
  const [upcomingTests, setUpcomingTests] = useState([
    {
      id: 1,
      testName: 'Annual Blood Work',
      scheduledDate: '2024-02-15',
      type: 'Laboratory',
      status: 'Scheduled',
      doctor: 'Dr. Smith',
      preparation: 'Fasting required 12 hours before test'
    },
    {
      id: 2,
      testName: 'Chest X-Ray',
      scheduledDate: '2024-02-20',
      type: 'Imaging',
      status: 'Scheduled',
      doctor: 'Dr. Johnson',
      preparation: 'No special preparation needed'
    },
    {
      id: 3,
      testName: 'ECG',
      scheduledDate: '2024-02-25',
      type: 'Cardiology',
      status: 'Pending',
      doctor: 'Dr. Williams',
      preparation: 'Avoid caffeine 2 hours before test'
    }
  ]);

  // Medication Reminders
  const [medicationReminders, setMedicationReminders] = useState([
    {
      id: 1,
      medication: 'Metformin 500mg',
      time: '08:00',
      dosage: '1 tablet',
      taken: false,
      category: 'morning'
    },
    {
      id: 2,
      medication: 'Lisinopril 10mg',
      time: '09:00',
      dosage: '1 tablet',
      taken: true,
      category: 'morning'
    },
    {
      id: 3,
      medication: 'Metformin 500mg',
      time: '20:00',
      dosage: '1 tablet',
      taken: false,
      category: 'evening'
    },
    {
      id: 4,
      medication: 'Atorvastatin 20mg',
      time: '21:00',
      dosage: '1 tablet',
      taken: false,
      category: 'evening'
    }
  ]);

  // Health Score Data
  const [healthScore, setHealthScore] = useState({
    overall: 85,
    categories: [
      { name: 'Vitals', score: 90, color: '#10b981' },
      { name: 'Medication', score: 95, color: '#3b82f6' },
      { name: 'Lifestyle', score: 80, color: '#f59e0b' },
      { name: 'Lab Results', score: 75, color: '#ef4444' }
    ],
    trends: [
      { month: 'Oct', score: 78 },
      { month: 'Nov', score: 80 },
      { month: 'Dec', score: 82 },
      { month: 'Jan', score: 85 }
    ]
  });

  const [prescriptions, setPrescriptions] = useState([
    {
      id: 1,
      medication: 'Metformin 500mg',
      dosage: 'Twice daily with meals',
      prescribedBy: 'Dr. Smith',
      prescribedDate: '2024-01-10',
      refills: 3,
      status: 'Active',
      category: 'Diabetes Management',
      sideEffects: 'Nausea, diarrhea (rare)',
      instructions: 'Take with food to reduce stomach upset',
      pharmacy: 'CVS Pharmacy - Main St',
      nextRefillDate: '2024-02-10',
      genericAvailable: true,
      cost: '$15.99',
      insuranceCovered: true
    },
    {
      id: 2,
      medication: 'Lisinopril 10mg',
      dosage: 'Once daily in the morning',
      prescribedBy: 'Dr. Johnson',
      prescribedDate: '2024-01-05',
      refills: 2,
      status: 'Active',
      category: 'Blood Pressure',
      sideEffects: 'Dry cough, dizziness (rare)',
      instructions: 'Take at the same time each day',
      pharmacy: 'Walgreens - Downtown',
      nextRefillDate: '2024-02-05',
      genericAvailable: true,
      cost: '$8.50',
      insuranceCovered: true
    },
    {
      id: 3,
      medication: 'Atorvastatin 20mg',
      dosage: 'Once daily in the evening',
      prescribedBy: 'Dr. Smith',
      prescribedDate: '2024-01-15',
      refills: 5,
      status: 'Active',
      category: 'Cholesterol Management',
      sideEffects: 'Muscle pain, liver problems (rare)',
      instructions: 'Take with or without food',
      pharmacy: 'CVS Pharmacy - Main St',
      nextRefillDate: '2024-02-15',
      genericAvailable: true,
      cost: '$12.75',
      insuranceCovered: true
    },
    {
      id: 4,
      medication: 'Omeprazole 20mg',
      dosage: 'Once daily before breakfast',
      prescribedBy: 'Dr. Williams',
      prescribedDate: '2024-01-08',
      refills: 1,
      status: 'Active',
      category: 'Acid Reflux',
      sideEffects: 'Headache, nausea (rare)',
      instructions: 'Take 30 minutes before first meal',
      pharmacy: 'Rite Aid - Oak Street',
      nextRefillDate: '2024-02-08',
      genericAvailable: true,
      cost: '$22.00',
      insuranceCovered: false
    }
  ]);

  const [labResults, setLabResults] = useState([
    {
      id: 1,
      testName: 'Complete Blood Count (CBC)',
      date: '2024-01-15',
      status: 'Normal',
      results: 'All values within normal range',
      doctor: 'Dr. Smith',
      category: 'Hematology',
      labName: 'Quest Diagnostics',
      detailedResults: {
        'White Blood Cells': { value: '7.2', unit: 'K/μL', normal: '4.5-11.0', status: 'Normal' },
        'Red Blood Cells': { value: '4.8', unit: 'M/μL', normal: '4.0-5.2', status: 'Normal' },
        'Hemoglobin': { value: '14.2', unit: 'g/dL', normal: '12.0-16.0', status: 'Normal' },
        'Hematocrit': { value: '42.1', unit: '%', normal: '36-46', status: 'Normal' },
        'Platelets': { value: '285', unit: 'K/μL', normal: '150-450', status: 'Normal' }
      },
      notes: 'All blood cell counts are within normal limits',
      nextTestDate: '2024-04-15'
    },
    {
      id: 2,
      testName: 'Comprehensive Metabolic Panel',
      date: '2024-01-15',
      status: 'Slightly Elevated',
      results: 'Glucose slightly elevated, other values normal',
      doctor: 'Dr. Smith',
      category: 'Chemistry',
      labName: 'LabCorp',
      detailedResults: {
        'Glucose': { value: '110', unit: 'mg/dL', normal: '70-100', status: 'High' },
        'Creatinine': { value: '0.9', unit: 'mg/dL', normal: '0.6-1.2', status: 'Normal' },
        'BUN': { value: '18', unit: 'mg/dL', normal: '7-20', status: 'Normal' },
        'Sodium': { value: '140', unit: 'mEq/L', normal: '136-145', status: 'Normal' },
        'Potassium': { value: '4.2', unit: 'mEq/L', normal: '3.5-5.0', status: 'Normal' }
      },
      notes: 'Glucose level suggests pre-diabetes. Recommend dietary changes.',
      nextTestDate: '2024-02-15'
    },
    {
      id: 3,
      testName: 'Lipid Panel',
      date: '2024-01-10',
      status: 'Normal',
      results: 'All cholesterol levels within target range',
      doctor: 'Dr. Johnson',
      category: 'Cardiology',
      labName: 'Quest Diagnostics',
      detailedResults: {
        'Total Cholesterol': { value: '185', unit: 'mg/dL', normal: '<200', status: 'Normal' },
        'LDL Cholesterol': { value: '110', unit: 'mg/dL', normal: '<100', status: 'Borderline' },
        'HDL Cholesterol': { value: '55', unit: 'mg/dL', normal: '>40', status: 'Normal' },
        'Triglycerides': { value: '120', unit: 'mg/dL', normal: '<150', status: 'Normal' }
      },
      notes: 'Good cholesterol profile. Continue current medication.',
      nextTestDate: '2024-07-10'
    },
    {
      id: 4,
      testName: 'Thyroid Function Test',
      date: '2024-01-08',
      status: 'Normal',
      results: 'Thyroid function within normal range',
      doctor: 'Dr. Williams',
      category: 'Endocrinology',
      labName: 'LabCorp',
      detailedResults: {
        'TSH': { value: '2.1', unit: 'mIU/L', normal: '0.4-4.0', status: 'Normal' },
        'Free T4': { value: '1.2', unit: 'ng/dL', normal: '0.8-1.8', status: 'Normal' },
        'Free T3': { value: '3.1', unit: 'pg/mL', normal: '2.3-4.2', status: 'Normal' }
      },
      notes: 'Thyroid function is normal. No medication needed.',
      nextTestDate: '2024-07-08'
    }
  ]);

  const [billingHistory, setBillingHistory] = useState([
    {
      id: 1,
      date: '2024-01-10',
      description: 'Consultation with Dr. Smith',
      amount: 500,
      status: 'Paid',
      paymentMethod: 'Credit Card',
      category: 'Consultation',
      insuranceClaimed: true,
      insuranceAmount: 400,
      patientAmount: 100,
      invoiceNumber: 'INV-2024-001',
      dueDate: '2024-01-25',
      paidDate: '2024-01-12'
    },
    {
      id: 2,
      date: '2024-01-15',
      description: 'Lab Tests - CBC, Glucose, Lipid Panel',
      amount: 300,
      status: 'Pending',
      paymentMethod: null,
      category: 'Laboratory',
      insuranceClaimed: false,
      insuranceAmount: 0,
      patientAmount: 300,
      invoiceNumber: 'INV-2024-002',
      dueDate: '2024-01-30'
    },
    {
      id: 3,
      date: '2024-01-08',
      description: 'Prescription - Metformin, Lisinopril',
      amount: 45,
      status: 'Paid',
      paymentMethod: 'Insurance',
      category: 'Pharmacy',
      insuranceClaimed: true,
      insuranceAmount: 35,
      patientAmount: 10,
      invoiceNumber: 'INV-2024-003',
      dueDate: '2024-01-23',
      paidDate: '2024-01-08'
    },
    {
      id: 4,
      date: '2024-01-05',
      description: 'Follow-up Consultation - Dr. Johnson',
      amount: 350,
      status: 'Paid',
      paymentMethod: 'Credit Card',
      category: 'Consultation',
      insuranceClaimed: true,
      insuranceAmount: 280,
      patientAmount: 70,
      invoiceNumber: 'INV-2024-004',
      dueDate: '2024-01-20',
      paidDate: '2024-01-07'
    },
    {
      id: 5,
      date: '2024-01-20',
      description: 'X-Ray - Chest',
      amount: 150,
      status: 'Pending',
      paymentMethod: null,
      category: 'Imaging',
      insuranceClaimed: false,
      insuranceAmount: 0,
      patientAmount: 150,
      invoiceNumber: 'INV-2024-005',
      dueDate: '2024-02-05'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'appointment',
      title: 'Appointment Reminder',
      message: 'You have an appointment with Dr. Smith tomorrow at 10:00 AM',
      date: '2024-01-20',
      read: false
    },
    {
      id: 2,
      type: 'prescription',
      title: 'Prescription Ready',
      message: 'Your prescription for Metformin is ready for pickup',
      date: '2024-01-19',
      read: false
    },
    {
      id: 3,
      type: 'lab',
      title: 'Lab Results Available',
      message: 'Your lab results from January 15th are now available',
      date: '2024-01-18',
      read: true
    }
  ]);

  useEffect(() => {
    // Only check role if user is loaded and not a patient
    if (user && user.role && user.role !== 'patient') {
      toast.error('Access denied. This portal is for patients only.');
      logout();
      return;
    }
    // Always fetch appointments for demo purposes
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const response = await appointmentAPI.getAppointments();
      if (response.data.success) {
        setAppointments(response.data.appointments || []);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Here you would call an API to update patient profile
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = (appointmentId) => {
    setShowBillingModal(true);
    setSelectedAppointment(appointmentId);
  };

  const downloadReceipt = (appointmentId) => {
    // Implement receipt download
    toast.success('Receipt downloaded successfully!');
  };

  const handleBookAppointment = () => {
    setShowBookingModal(true);
  };

  const handleAppointmentBooked = (newAppointment) => {
    setAppointments(prev => [newAppointment, ...prev]);
    toast.success('Appointment booked successfully!');
  };

  const handleCancelAppointment = (appointmentId) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
      )
    );
    toast.success('Appointment cancelled successfully!');
  };

  const handleRescheduleAppointment = (appointmentId) => {
    setShowBookingModal(true);
    setSelectedAppointment(appointmentId);
    toast.info('Please select new date and time for rescheduling');
  };

  const getAppointmentStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-600';
      case 'pending': return 'bg-yellow-100 text-yellow-600';
      case 'cancelled': return 'bg-red-100 text-red-600';
      case 'completed': return 'bg-blue-100 text-blue-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'emergency': return 'bg-red-100 text-red-600';
      case 'urgent': return 'bg-orange-100 text-orange-600';
      case 'normal': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  // Medication reminder functions
  const markMedicationTaken = (medicationId) => {
    setMedicationReminders(prev => 
      prev.map(med => 
        med.id === medicationId ? { ...med, taken: !med.taken } : med
      )
    );
    toast.success('Medication status updated!');
  };

  // Quick action functions
  const handleQuickBookAppointment = () => {
    setShowBookingModal(true);
  };

  const handleQuickViewPrescriptions = () => {
    setActiveTab('prescriptions');
  };

  const handleQuickViewLabResults = () => {
    setActiveTab('labresults');
  };

  const handleQuickViewBilling = () => {
    setActiveTab('billing');
  };

  const handleEmergencyContact = () => {
    toast.success('Emergency contact notification sent to your doctor!');
  };

  // Health score calculation
  const getHealthScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthScoreStatus = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Fair';
    return 'Needs Attention';
  };

  const handleViewPrescriptions = () => {
    setShowPrescriptionModal(true);
  };

  const handleViewLabResults = () => {
    setShowLabResultsModal(true);
  };

  const handleViewBilling = () => {
    setShowBillingModal(true);
  };

  const handleViewNotifications = () => {
    setShowNotifications(true);
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const getUnreadNotificationCount = () => {
    return notifications.filter(notif => !notif.read).length;
  };

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return 0;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getHealthStatus = () => {
    const bmi = healthMetrics.bmi;
    if (bmi < 18.5) return { status: 'Underweight', color: 'text-blue-600' };
    if (bmi >= 18.5 && bmi < 25) return { status: 'Normal', color: 'text-green-600' };
    if (bmi >= 25 && bmi < 30) return { status: 'Overweight', color: 'text-yellow-600' };
    return { status: 'Obese', color: 'text-red-600' };
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Invalid Date';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Invalid Date';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'Invalid Time';
    return timeString;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="patient-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="dashboard-title">Patient Portal</h1>
            <p className="dashboard-subtitle">Welcome back, {user?.name} • Age: {calculateAge(profileData.dateOfBirth)}</p>
          </div>
          <div className="header-right">
            <div className="header-actions">
              <button onClick={handleViewNotifications} className="notification-btn">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.828 7l2.586 2.586a2 2 0 002.828 0L12.828 7H4.828z" />
                </svg>
                {getUnreadNotificationCount() > 0 && (
                  <span className="notification-badge">{getUnreadNotificationCount()}</span>
                )}
              </button>
              <button onClick={handleBookAppointment} className="book-appointment-btn">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Book Appointment
              </button>
              <button onClick={logout} className="logout-btn">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav">
        <button 
          className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
          </svg>
          Dashboard
        </button>
        <button 
          className={`nav-tab ${activeTab === 'appointments' ? 'active' : ''}`}
          onClick={() => setActiveTab('appointments')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Appointments
        </button>
        <button 
          className={`nav-tab ${activeTab === 'prescriptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('prescriptions')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          Prescriptions
        </button>
        <button 
          className={`nav-tab ${activeTab === 'labresults' ? 'active' : ''}`}
          onClick={() => setActiveTab('labresults')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Lab Results
        </button>
        <button 
          className={`nav-tab ${activeTab === 'billing' ? 'active' : ''}`}
          onClick={() => setActiveTab('billing')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          Billing
        </button>
        <button 
          className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Profile
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-overview">
            {/* Quick Actions Bar */}
            <div className="quick-actions-bar">
              <h2 className="section-title">Quick Actions</h2>
              <div className="quick-actions-grid">
                <button onClick={handleQuickBookAppointment} className="quick-action-btn primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Book Appointment</span>
                </button>
                <button onClick={handleQuickViewPrescriptions} className="quick-action-btn secondary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  <span>View Prescriptions</span>
                </button>
                <button onClick={handleQuickViewLabResults} className="quick-action-btn secondary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Lab Results</span>
                </button>
                <button onClick={handleQuickViewBilling} className="quick-action-btn secondary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span>Billing</span>
                </button>
                <button onClick={handleEmergencyContact} className="quick-action-btn emergency">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span>Emergency</span>
                </button>
              </div>
            </div>

            {/* Health Score & Wellness Index */}
            <div className="health-score-section">
              <h2 className="section-title">Health Score & Wellness Index</h2>
              <div className="health-score-grid">
                <div className="health-score-card">
                  <div className="score-header">
                    <h3>Overall Health Score</h3>
                    <span className={`score-status ${getHealthScoreColor(healthScore.overall)}`}>
                      {getHealthScoreStatus(healthScore.overall)}
                    </span>
                  </div>
                  <div className="score-display">
                    <div className="score-circle">
                      <span className="score-number">{healthScore.overall}</span>
                      <span className="score-label">/100</span>
                    </div>
                  </div>
                  <div className="score-trend">
                    <span className="trend-text">↗ +3 from last month</span>
                  </div>
                </div>

                <div className="health-categories">
                  <h4>Health Categories</h4>
                  <div className="categories-grid">
                    {healthScore.categories.map((category, index) => (
                      <div key={index} className="category-item">
                        <div className="category-info">
                          <span className="category-name">{category.name}</span>
                          <span className="category-score">{category.score}/100</span>
                        </div>
                        <div className="category-bar">
                          <div 
                            className="category-fill" 
                            style={{ 
                              width: `${category.score}%`, 
                              backgroundColor: category.color 
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Health Metrics Overview */}
            <div className="health-overview">
              <h2 className="section-title">Health Overview</h2>
              <div className="health-metrics-grid">
                <div className="health-metric-card">
                  <div className="metric-header">
                    <h3>Blood Pressure</h3>
                    <span className="metric-status normal">Normal</span>
                  </div>
                  <div className="metric-value">
                    <span className="value-large">{healthMetrics.bloodPressure.systolic}/{healthMetrics.bloodPressure.diastolic}</span>
                    <span className="value-unit">mmHg</span>
                  </div>
                  <p className="metric-date">Last checked: {formatDate(healthMetrics.bloodPressure.lastChecked)}</p>
                </div>

                <div className="health-metric-card">
                  <div className="metric-header">
                    <h3>Heart Rate</h3>
                    <span className="metric-status normal">Normal</span>
                  </div>
                  <div className="metric-value">
                    <span className="value-large">{healthMetrics.heartRate.rate}</span>
                    <span className="value-unit">bpm</span>
                  </div>
                  <p className="metric-date">Last checked: {formatDate(healthMetrics.heartRate.lastChecked)}</p>
                </div>

                <div className="health-metric-card">
                  <div className="metric-header">
                    <h3>BMI</h3>
                    <span className={`metric-status ${getHealthStatus().color.replace('text-', '')}`}>
                      {getHealthStatus().status}
                    </span>
                  </div>
                  <div className="metric-value">
                    <span className="value-large">{healthMetrics.bmi}</span>
                    <span className="value-unit">kg/m²</span>
                  </div>
                  <p className="metric-details">
                    Weight: {healthMetrics.weight.value}{healthMetrics.weight.unit} • 
                    Height: {healthMetrics.height.value}{healthMetrics.height.unit}
                  </p>
                </div>

                <div className="health-metric-card">
                  <div className="metric-header">
                    <h3>Active Prescriptions</h3>
                    <span className="metric-status warning">Review</span>
                  </div>
                  <div className="metric-value">
                    <span className="value-large">{prescriptions.length}</span>
                    <span className="value-unit">medications</span>
                  </div>
                  <button onClick={handleViewPrescriptions} className="metric-action">
                    View Prescriptions
                  </button>
                </div>
              </div>
            </div>

            {/* Vitals Trend Charts */}
            <div className="vitals-trends-section">
              <h2 className="section-title">Vitals Trends</h2>
              <div className="charts-grid">
                <div className="chart-card">
                  <h3>Blood Pressure Trend</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={vitalsTrends.bloodPressure}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="systolic" stroke="#ef4444" strokeWidth={2} name="Systolic" />
                      <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" strokeWidth={2} name="Diastolic" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card">
                  <h3>Heart Rate Trend</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={vitalsTrends.heartRate}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="rate" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card">
                  <h3>Blood Sugar Levels</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={vitalsTrends.bloodSugar}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="fasting" stroke="#f59e0b" strokeWidth={2} name="Fasting" />
                      <Line type="monotone" dataKey="postMeal" stroke="#8b5cf6" strokeWidth={2} name="Post-Meal" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card">
                  <h3>BMI Trend</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={vitalsTrends.bmi}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="bmi" fill="#06b6d4" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Medication Reminder Widget */}
            <div className="medication-reminders-section">
              <h2 className="section-title">Today's Medication Reminders</h2>
              <div className="medication-reminders-grid">
                {medicationReminders.map((medication) => (
                  <div key={medication.id} className={`medication-reminder-card ${medication.taken ? 'taken' : 'pending'}`}>
                    <div className="medication-header">
                      <div className="medication-info">
                        <h4>{medication.medication}</h4>
                        <p className="medication-time">{medication.time}</p>
                        <p className="medication-dosage">{medication.dosage}</p>
                      </div>
                      <div className="medication-status">
                        <button 
                          onClick={() => markMedicationTaken(medication.id)}
                          className={`medication-check-btn ${medication.taken ? 'checked' : 'unchecked'}`}
                        >
                          {medication.taken ? (
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="medication-category">
                      <span className={`category-badge ${medication.category}`}>
                        {medication.category === 'morning' ? '🌅 Morning' : '🌙 Evening'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Tests/Reports Section */}
            <div className="upcoming-tests-section">
              <h2 className="section-title">Upcoming Tests & Reports</h2>
              <div className="upcoming-tests-grid">
                {upcomingTests.map((test) => (
                  <div key={test.id} className="upcoming-test-card">
                    <div className="test-header">
                      <h4>{test.testName}</h4>
                      <span className={`test-status ${test.status.toLowerCase()}`}>
                        {test.status}
                      </span>
                    </div>
                    <div className="test-details">
                      <div className="test-detail-item">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{formatDate(test.scheduledDate)}</span>
                      </div>
                      <div className="test-detail-item">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>{test.doctor}</span>
                      </div>
                      <div className="test-detail-item">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>{test.type}</span>
                      </div>
                    </div>
                    <div className="test-preparation">
                      <p><strong>Preparation:</strong> {test.preparation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon bg-blue-100 text-blue-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number">{appointments.length}</h3>
                  <p className="stat-label">Total Appointments</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon bg-green-100 text-green-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number">{appointments.filter(apt => apt.status === 'confirmed').length}</h3>
                  <p className="stat-label">Confirmed</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon bg-yellow-100 text-yellow-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number">{appointments.filter(apt => apt.status === 'pending').length}</h3>
                  <p className="stat-label">Pending</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon bg-purple-100 text-purple-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number">₹{billingHistory.reduce((sum, bill) => sum + (bill.status === 'Paid' ? bill.amount : 0), 0)}</h3>
                  <p className="stat-label">Total Paid</p>
                </div>
              </div>
            </div>

            <div className="recent-appointments">
              <h2 className="section-title">Recent Appointments</h2>
              {appointments.length > 0 ? (
                <div className="appointments-list">
                  {appointments.slice(0, 3).map((appointment) => (
                    <div key={appointment.id} className="appointment-card">
                      <div className="appointment-info">
                        <h3 className="appointment-doctor">{appointment.doctor}</h3>
                        <p className="appointment-date">{formatDate(appointment.date)}</p>
                        <p className="appointment-time">{formatTime(appointment.time)}</p>
                        <p className="appointment-reason">{appointment.reason}</p>
                      </div>
                      <div className="appointment-status">
                        <span className={`status-badge ${getAppointmentStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                      <div className="appointment-actions">
                        <button 
                          onClick={() => handlePayment(appointment.id)}
                          className="action-btn primary"
                        >
                          Pay
                        </button>
                        <button 
                          onClick={() => downloadReceipt(appointment.id)}
                          className="action-btn secondary"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Receipt
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500">No appointments found</p>
                  <p className="text-sm text-gray-400">Book your first appointment to get started</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <AppointmentsSection
            appointments={appointments}
            onBookAppointment={handleBookAppointment}
            onUpdateAppointment={(appointmentId, updates) => {
              setAppointments(prev => 
                prev.map(apt => 
                  apt.id === appointmentId ? { ...apt, ...updates } : apt
                )
              );
            }}
          />
        )}

        {activeTab === 'prescriptions' && (
          <div className="prescriptions-section">
            <div className="section-header">
              <h2 className="section-title">My Prescriptions</h2>
              <div className="header-actions">
                <div className="prescription-filters">
                  <select className="filter-select">
                    <option value="all">All Prescriptions</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="refill-needed">Refill Needed</option>
                  </select>
                </div>
                <button onClick={handleViewPrescriptions} className="btn-primary">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View All
                </button>
              </div>
            </div>

            {/* Prescription Statistics */}
            <div className="prescription-stats">
              <div className="stat-item">
                <span className="stat-number">{prescriptions.length}</span>
                <span className="stat-label">Total</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{prescriptions.filter(p => p.status === 'Active').length}</span>
                <span className="stat-label">Active</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{prescriptions.filter(p => p.refills <= 1).length}</span>
                <span className="stat-label">Refill Needed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">${prescriptions.reduce((sum, p) => sum + parseFloat(p.cost.replace('$', '')), 0).toFixed(2)}</span>
                <span className="stat-label">Total Cost</span>
              </div>
            </div>

            <div className="prescriptions-grid">
              {prescriptions.map((prescription) => (
                <div key={prescription.id} className="prescription-card">
                  <div className="prescription-header">
                    <h3 className="medication-name">{prescription.medication}</h3>
                    <div className="prescription-badges">
                      <span className={`status-badge ${prescription.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                        {prescription.status}
                      </span>
                      <span className={`category-badge ${prescription.category === 'Diabetes Management' ? 'bg-blue-100 text-blue-600' : 
                        prescription.category === 'Blood Pressure' ? 'bg-red-100 text-red-600' :
                        prescription.category === 'Cholesterol Management' ? 'bg-purple-100 text-purple-600' :
                        'bg-yellow-100 text-yellow-600'}`}>
                        {prescription.category}
                      </span>
                    </div>
                  </div>

                  <div className="prescription-details">
                    <div className="detail-item">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span><strong>Dosage:</strong> {prescription.dosage}</span>
                    </div>
                    <div className="detail-item">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span><strong>Prescribed by:</strong> Dr. {prescription.prescribedBy}</span>
                    </div>
                    <div className="detail-item">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span><strong>Prescribed:</strong> {formatDate(prescription.prescribedDate)}</span>
                    </div>
                    <div className="detail-item">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      <span><strong>Refills:</strong> {prescription.refills} remaining</span>
                    </div>
                    <div className="detail-item">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span><strong>Pharmacy:</strong> {prescription.pharmacy}</span>
                    </div>
                    <div className="detail-item">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                      <span><strong>Cost:</strong> {prescription.cost} {prescription.insuranceCovered ? '(Insurance Covered)' : '(Not Covered)'}</span>
                    </div>
                  </div>

                  <div className="prescription-additional-info">
                    <div className="info-section">
                      <h4>Instructions</h4>
                      <p>{prescription.instructions}</p>
                    </div>
                    <div className="info-section">
                      <h4>Side Effects</h4>
                      <p>{prescription.sideEffects}</p>
                    </div>
                    <div className="info-section">
                      <h4>Next Refill Date</h4>
                      <p>{formatDate(prescription.nextRefillDate)}</p>
                    </div>
                  </div>

                  <div className="prescription-actions">
                    <button className="action-btn secondary">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download
                    </button>
                    <button className="action-btn primary">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      Request Refill
                    </button>
                    <button className="action-btn secondary">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Contact Doctor
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'labresults' && (
          <LabResultsPage />
        )}

        {activeTab === 'billing' && (
          <BillingSection 
            billingHistory={billingHistory}
            onUpdateBilling={(updatedHistory) => setBillingHistory(updatedHistory)}
          />
        )}

        {activeTab === 'profile' && (
          <EnhancedProfileSection 
            patient={profileData}
            onUpdatePatient={handleProfileUpdate}
            onLogout={logout}
          />
        )}
      </main>

      {/* Modals */}
      <AppointmentBookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        onAppointmentBooked={handleAppointmentBooked}
      />

      <PrescriptionModal
        isOpen={showPrescriptionModal}
        onClose={() => setShowPrescriptionModal(false)}
        prescriptions={prescriptions}
      />

      <LabResultsModal
        isOpen={showLabResultsModal}
        onClose={() => setShowLabResultsModal(false)}
        labResults={labResults}
      />

      <BillingModal
        isOpen={showBillingModal}
        onClose={() => setShowBillingModal(false)}
        billingHistory={billingHistory}
      />

      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        onMarkAsRead={markNotificationAsRead}
      />
    </div>
  );
};

export default PatientDashboard;
