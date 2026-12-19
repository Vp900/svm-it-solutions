export const DEFAULT_COMPANY = {
  name: 'SVM IT Solutions',
  tagline: 'Technology That Moves Your Business',
  address: 'Bhitauli, Lucknow, Uttar Pradesh 226013',
  email: 'info@svmitsolutions.com',
  phone: '+91 95985 48727',
  website: 'https://svmitsolutions.com',
  jurisdiction: 'Lucknow, Uttar Pradesh',
  workMode: 'Work From Home (Remote)',
  workingHours: 'Monday to Friday, 10:00 AM – 7:00 PM IST',
  probationMonths: 3,
  noticeDays: 30,
  annualLeaves: 15,
  signatoryName: 'Mohit Patel',
  signatoryTitle: 'Founder & Managing Director',
};

export const DEFAULT_EMPLOYEE = {
  empId: 'SVM-2025-014',
  name: 'Vikas Pal',
  fatherName: 'Shri Rajesh Pal',
  email: 'vikas.pal@svmitsolutions.com',
  phone: '+91 98765 43210',
  address: 'Lucknow, Uttar Pradesh',
  designation: 'Full Stack Developer',
  department: 'Engineering & Product Development',
  offerDate: '2025-09-01',
  joiningDate: '2025-09-08',
  confirmationDate: '2025-12-08',
  incrementDate: '2026-09-08',
  resignationDate: '2026-11-15',
  lastWorkingDate: '2026-12-15',
  relievingDate: '2026-12-16',
  monthlyGross: 45000,
  incrementPercent: 18,
  payslipMonth: 'November 2026',
  paidDays: 30,
  bankName: 'HDFC Bank',
  accountLast4: '4821',
  panNumber: 'ABCDE1234F',
  leaveEncashmentDays: 4,
  bonusAmount: 0,
  deductionsAmount: 0,
  internshipDuration: '3 Months',
  stipend: 8000,
  internStartDate: '2026-09-01',
  internEndDate: '2026-11-30',
  projectTitle: 'Full Stack Web Portal & REST APIs',
  mentorName: 'Mohit Patel',
};

export const DEFAULT_SAVED_RECORDS = [
  {
    id: 'rec-vikas-offer',
    letterId: 'offer',
    letterTitle: 'Offer Letter',
    refNo: 'SVM/HR/2025/OFF-014',
    createdAt: '2025-09-01',
    employee: { ...DEFAULT_EMPLOYEE },
  },
  {
    id: 'rec-vikas-rel',
    letterId: 'relieving',
    letterTitle: 'Relieving Letter',
    refNo: 'SVM/HR/2026/REL-014',
    createdAt: '2026-12-16',
    employee: { ...DEFAULT_EMPLOYEE },
  },
];

export const LETTER_GROUPS = [
  {
    group: '1. Hiring & Onboarding',
    items: [
      { id: 'offer', title: 'Offer Letter', code: 'OFF' },
      { id: 'appointment', title: 'Appointment Letter', code: 'APT' },
      { id: 'nda', title: 'NDA & Confidentiality', code: 'NDA' },
    ],
  },
  {
    group: '2. Internship Program',
    items: [
      { id: 'intern-offer', title: 'Internship Offer Letter', code: 'INT-O' },
      { id: 'intern-certificate', title: 'Internship Certificate', code: 'INT-C' },
    ],
  },
  {
    group: '3. Active Employment',
    items: [
      { id: 'confirmation', title: 'Probation Confirmation', code: 'CNF' },
      { id: 'payslip', title: 'Monthly Salary Slip', code: 'PAY' },
      { id: 'increment', title: 'Appraisal / Increment Letter', code: 'INC' },
      { id: 'bonafide', title: 'Bonafide / NOC Certificate', code: 'BON' },
    ],
  },
  {
    group: '4. Situational',
    items: [
      { id: 'warning', title: 'Warning / Show Cause Notice', code: 'WRN' },
    ],
  },
  {
    group: '5. Exit & Offboarding',
    items: [
      { id: 'resignation', title: 'Resignation Acceptance', code: 'RES' },
      { id: 'noc-clearance', title: 'No Dues / Clearance', code: 'CLR' },
      { id: 'relieving', title: 'Relieving Letter', code: 'REL' },
      { id: 'experience', title: 'Experience Letter', code: 'EXP' },
      { id: 'fnf', title: 'Full & Final (F&F) Settlement', code: 'FNF' },
    ],
  },
];

export function formatIndianDate(isoDate) {
  if (!isoDate) return '—';
  const date = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatINR(amount) {
  const num = Number(amount) || 0;
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

export function calculateSalaryBreakup(monthlyGross) {
  const gross = Math.max(Number(monthlyGross) || 0, 0);
  const basic = Math.round(gross * 0.5);
  const hra = Math.round(gross * 0.25);
  const conveyance = Math.round(gross * 0.1);
  const special = gross - (basic + hra + conveyance);
  const professionalTax = gross >= 15000 ? 200 : 0;
  const tds = 0;
  const netPay = gross - professionalTax - tds;

  return {
    basic,
    hra,
    conveyance,
    special,
    gross,
    annualCtc: gross * 12,
    professionalTax,
    tds,
    totalDeductions: professionalTax + tds,
    netPay,
  };
}

export function calculateTenureText(startIso, endIso) {
  if (!startIso || !endIso) return '15 Months';
  const start = new Date(startIso + 'T00:00:00');
  const end = new Date(endIso + 'T00:00:00');
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return '15 Months';
  const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  const days = end.getDate() - start.getDate();
  if (months <= 0) return `${Math.max(days, 1)} Days`;
  return days >= 0 ? `${months} Months${days > 0 ? `, ${days} Days` : ''}` : `${months - 1} Months`;
}
