// Dummy data for lab results
export const labResultsData = [
  {
    id: 1,
    testName: "Complete Blood Count (CBC)",
    testCode: "CBC-001",
    date: "2024-01-15",
    status: "completed",
    resultSummary: "normal",
    doctor: "Dr. Sarah Smith",
    department: "Hematology",
    orderedBy: "Dr. Michael Johnson",
    priority: "routine",
    results: {
      hemoglobin: { value: 13.5, unit: "g/dL", reference: "12-16", status: "normal" },
      hematocrit: { value: 40.2, unit: "%", reference: "36-46", status: "normal" },
      whiteBloodCells: { value: 7.2, unit: "K/μL", reference: "4.5-11.0", status: "normal" },
      platelets: { value: 285, unit: "K/μL", reference: "150-450", status: "normal" },
      redBloodCells: { value: 4.5, unit: "M/μL", reference: "4.0-5.2", status: "normal" }
    },
    notes: "All values within normal range. No abnormalities detected.",
    hasTrend: true,
    trendData: [
      { date: "2023-10-15", hemoglobin: 12.8 },
      { date: "2023-12-15", hemoglobin: 13.1 },
      { date: "2024-01-15", hemoglobin: 13.5 }
    ]
  },
  {
    id: 2,
    testName: "Lipid Profile",
    testCode: "LIP-002",
    date: "2024-01-10",
    status: "completed",
    resultSummary: "abnormal",
    doctor: "Dr. Emily Chen",
    department: "Cardiology",
    orderedBy: "Dr. Sarah Smith",
    priority: "routine",
    results: {
      totalCholesterol: { value: 245, unit: "mg/dL", reference: "<200", status: "abnormal" },
      ldlCholesterol: { value: 165, unit: "mg/dL", reference: "<100", status: "abnormal" },
      hdlCholesterol: { value: 35, unit: "mg/dL", reference: ">40", status: "abnormal" },
      triglycerides: { value: 180, unit: "mg/dL", reference: "<150", status: "abnormal" }
    },
    notes: "Elevated cholesterol levels detected. Recommend dietary changes and follow-up consultation.",
    hasTrend: true,
    trendData: [
      { date: "2023-08-10", totalCholesterol: 220 },
      { date: "2023-11-10", totalCholesterol: 235 },
      { date: "2024-01-10", totalCholesterol: 245 }
    ]
  },
  {
    id: 3,
    testName: "Blood Glucose (Fasting)",
    testCode: "GLU-003",
    date: "2024-01-12",
    status: "completed",
    resultSummary: "normal",
    doctor: "Dr. Robert Wilson",
    department: "Endocrinology",
    orderedBy: "Dr. Emily Chen",
    priority: "routine",
    results: {
      fastingGlucose: { value: 95, unit: "mg/dL", reference: "70-100", status: "normal" },
      hba1c: { value: 5.4, unit: "%", reference: "<5.7", status: "normal" }
    },
    notes: "Blood glucose levels are within normal range. Good diabetic control.",
    hasTrend: true,
    trendData: [
      { date: "2023-09-12", fastingGlucose: 98 },
      { date: "2023-12-12", fastingGlucose: 92 },
      { date: "2024-01-12", fastingGlucose: 95 }
    ]
  },
  {
    id: 4,
    testName: "Thyroid Function Test",
    testCode: "THY-004",
    date: "2024-01-08",
    status: "pending",
    resultSummary: "pending",
    doctor: "Dr. Lisa Anderson",
    department: "Endocrinology",
    orderedBy: "Dr. Robert Wilson",
    priority: "routine",
    results: null,
    notes: "Test results are being processed. Expected completion within 2-3 business days.",
    hasTrend: false,
    trendData: []
  },
  {
    id: 5,
    testName: "Liver Function Test",
    testCode: "LFT-005",
    date: "2024-01-05",
    status: "completed",
    resultSummary: "normal",
    doctor: "Dr. David Brown",
    department: "Gastroenterology",
    orderedBy: "Dr. Lisa Anderson",
    priority: "routine",
    results: {
      alt: { value: 28, unit: "U/L", reference: "7-56", status: "normal" },
      ast: { value: 32, unit: "U/L", reference: "10-40", status: "normal" },
      bilirubin: { value: 0.8, unit: "mg/dL", reference: "0.1-1.2", status: "normal" },
      alkalinePhosphatase: { value: 85, unit: "U/L", reference: "44-147", status: "normal" }
    },
    notes: "All liver function markers are within normal limits.",
    hasTrend: false,
    trendData: []
  },
  {
    id: 6,
    testName: "Urinalysis",
    testCode: "URI-006",
    date: "2024-01-03",
    status: "completed",
    resultSummary: "abnormal",
    doctor: "Dr. Jennifer Lee",
    department: "Nephrology",
    orderedBy: "Dr. David Brown",
    priority: "routine",
    results: {
      protein: { value: "2+", unit: "", reference: "Negative", status: "abnormal" },
      glucose: { value: "Negative", unit: "", reference: "Negative", status: "normal" },
      blood: { value: "1+", unit: "", reference: "Negative", status: "abnormal" },
      specificGravity: { value: 1.025, unit: "", reference: "1.005-1.030", status: "normal" }
    },
    notes: "Protein and blood detected in urine. Recommend follow-up with nephrologist.",
    hasTrend: false,
    trendData: []
  },
  {
    id: 7,
    testName: "Vitamin D Level",
    testCode: "VIT-007",
    date: "2023-12-20",
    status: "completed",
    resultSummary: "abnormal",
    doctor: "Dr. Mark Taylor",
    department: "Internal Medicine",
    orderedBy: "Dr. Jennifer Lee",
    priority: "routine",
    results: {
      vitaminD: { value: 18, unit: "ng/mL", reference: "30-100", status: "abnormal" }
    },
    notes: "Vitamin D deficiency detected. Recommend supplementation and follow-up testing.",
    hasTrend: false,
    trendData: []
  },
  {
    id: 8,
    testName: "COVID-19 PCR Test",
    testCode: "COV-008",
    date: "2024-01-14",
    status: "completed",
    resultSummary: "normal",
    doctor: "Dr. Amanda Garcia",
    department: "Infectious Disease",
    orderedBy: "Dr. Mark Taylor",
    priority: "urgent",
    results: {
      covid19: { value: "Negative", unit: "", reference: "Negative", status: "normal" }
    },
    notes: "COVID-19 test result is negative. No active infection detected.",
    hasTrend: false,
    trendData: []
  }
];

export const departments = [
  "All Departments",
  "Hematology",
  "Cardiology", 
  "Endocrinology",
  "Gastroenterology",
  "Nephrology",
  "Internal Medicine",
  "Infectious Disease"
];

export const statusOptions = [
  "All Status",
  "Pending",
  "Completed", 
  "Reviewed"
];

export const priorityOptions = [
  "All Priority",
  "Routine",
  "Urgent",
  "Critical"
];
