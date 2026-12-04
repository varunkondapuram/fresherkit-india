// Salary Calculator India (Old & New Tax Regime FY 2024-25)
export interface SalaryInput {
  basic: number;
  hra: number;
  specialAllowance: number;
  lta: number;
  otherAllowances: number;
  bonus: number;
  pfEmployee: number;
  pfEmployer: number;
  professionalTax: number;
  taxRegime: 'old' | 'new';
  age: number;
  deductions80C: number;
  deductions80D: number;
  standardDeduction: number;
  hraExemption: number;
}

export interface SalaryResult {
  grossMonthly: number;
  grossAnnual: number;
  totalDeductionsMonthly: number;
  totalDeductionsAnnual: number;
  taxableIncome: number;
  incomeTax: number;
  cess: number;
  totalTax: number;
  netMonthly: number;
  netAnnual: number;
  breakdown: {
    earnings: Record<string, number>;
    deductions: Record<string, number>;
    taxCalculation: Record<string, number>;
  };
}

// Tax slabs for FY 2024-25 (AY 2025-26)
const OLD_REGIME_SLABS = [
  { min: 0, max: 250000, rate: 0 },
  { min: 250000, max: 500000, rate: 0.05 },
  { min: 500000, max: 1000000, rate: 0.2 },
  { min: 1000000, max: Infinity, rate: 0.3 },
];

const OLD_REGIME_SLABS_SENIOR = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 500000, rate: 0.05 },
  { min: 500000, max: 1000000, rate: 0.2 },
  { min: 1000000, max: Infinity, rate: 0.3 },
];

const OLD_REGIME_SLABS_SUPER_SENIOR = [
  { min: 0, max: 500000, rate: 0 },
  { min: 500000, max: 1000000, rate: 0.2 },
  { min: 1000000, max: Infinity, rate: 0.3 },
];

const NEW_REGIME_SLABS = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 600000, rate: 0.05 },
  { min: 600000, max: 900000, rate: 0.1 },
  { min: 900000, max: 1200000, rate: 0.15 },
  { min: 1200000, max: 1500000, rate: 0.2 },
  { min: 1500000, max: Infinity, rate: 0.3 },
];

function calculateTax(income: number, slabs: typeof OLD_REGIME_SLABS): number {
  let tax = 0;
  for (const slab of slabs) {
    if (income > slab.min) {
      const taxableInSlab = Math.min(income, slab.max) - slab.min;
      tax += taxableInSlab * slab.rate;
    }
  }
  return tax;
}

export function calculateSalary(input: SalaryInput): SalaryResult {
  const {
    basic,
    hra,
    specialAllowance,
    lta,
    otherAllowances,
    bonus,
    pfEmployee,
    pfEmployer,
    professionalTax,
    taxRegime,
    age,
    deductions80C,
    deductions80D,
    standardDeduction,
    hraExemption,
  } = input;

  // Monthly earnings
  const earnings = {
    basic,
    hra,
    specialAllowance,
    lta,
    otherAllowances,
    bonus: bonus / 12, // Monthly bonus
  };

  const grossMonthly = Object.values(earnings).reduce((a, b) => a + b, 0);
  const grossAnnual = grossMonthly * 12;

  // Monthly deductions (non-tax)
  const monthlyDeductions = {
    pfEmployee,
    professionalTax: professionalTax / 12,
  };

  // Annual deductions for tax calculation
  const annualPfEmployee = pfEmployee * 12;
  const annualProfessionalTax = professionalTax;

  let taxableIncome = grossAnnual;
  let taxCalculation: Record<string, number> = {};

  if (taxRegime === 'old') {
    // Old regime deductions
    const stdDeduction = standardDeduction; // 50000
    const hraExempt = Math.min(hraExemption, hra * 12); // HRA exemption
    const deduction80C = Math.min(deductions80C, 150000);
    const deduction80D = Math.min(deductions80D, age >= 60 ? 50000 : 25000);

    const totalDeductions = stdDeduction + hraExempt + deduction80C + deduction80D + annualPfEmployee + annualProfessionalTax;
    taxableIncome = Math.max(0, grossAnnual - totalDeductions);

    // Select slab based on age
    let slabs = OLD_REGIME_SLABS;
    if (age >= 80) slabs = OLD_REGIME_SLABS_SUPER_SENIOR;
    else if (age >= 60) slabs = OLD_REGIME_SLABS_SENIOR;

    const incomeTax = calculateTax(taxableIncome, slabs);
    const rebate = taxableIncome <= 500000 ? Math.min(incomeTax, 12500) : 0; // Section 87A
    const taxAfterRebate = Math.max(0, incomeTax - rebate);
    const cess = taxAfterRebate * 0.04;
    const totalTax = taxAfterRebate + cess;

    taxCalculation = {
      grossAnnual,
      standardDeduction: stdDeduction,
      hraExemption: hraExempt,
      deduction80C,
      deduction80D,
      pfEmployee: annualPfEmployee,
      professionalTax: annualProfessionalTax,
      totalDeductions,
      taxableIncome,
      incomeTax,
      rebate87A: rebate,
      taxAfterRebate,
      cess,
      totalTax,
    };
  } else {
    // New regime - only standard deduction of 75000 (from FY 2024-25)
    const stdDeduction = 75000;
    const totalDeductions = stdDeduction;
    taxableIncome = Math.max(0, grossAnnual - totalDeductions);

    const incomeTax = calculateTax(taxableIncome, NEW_REGIME_SLABS);
    const rebate = taxableIncome <= 700000 ? Math.min(incomeTax, 25000) : 0; // Section 87A new regime
    const taxAfterRebate = Math.max(0, incomeTax - rebate);
    const cess = taxAfterRebate * 0.04;
    const totalTax = taxAfterRebate + cess;

    taxCalculation = {
      grossAnnual,
      standardDeduction: stdDeduction,
      totalDeductions,
      taxableIncome,
      incomeTax,
      rebate87A: rebate,
      taxAfterRebate,
      cess,
      totalTax,
    };
  }

  const totalDeductionsMonthly = Object.values(monthlyDeductions).reduce((a, b) => a + b, 0) + (taxCalculation.totalTax / 12);
  const totalDeductionsAnnual = totalDeductionsMonthly * 12;
  const netMonthly = grossMonthly - totalDeductionsMonthly;
  const netAnnual = netMonthly * 12;

  return {
    grossMonthly,
    grossAnnual,
    totalDeductionsMonthly,
    totalDeductionsAnnual,
    taxableIncome,
    incomeTax: taxCalculation.incomeTax,
    cess: taxCalculation.cess,
    totalTax: taxCalculation.totalTax,
    netMonthly,
    netAnnual,
    breakdown: {
      earnings,
      deductions: monthlyDeductions,
      taxCalculation,
    },
  };
}

// CTC to In-Hand Calculator
export interface CTCInput {
  ctc: number;
  basicPercent: number;
  hraPercent: number;
  specialAllowancePercent: number;
  lta: number;
  bonus: number;
  pfEmployeePercent: number;
  pfEmployerPercent: number;
  professionalTax: number;
  taxRegime: 'old' | 'new';
  age: number;
  deductions80C: number;
  deductions80D: number;
}

export interface CTCResult {
  monthlyCTC: number;
  annualCTC: number;
  grossMonthly: number;
  grossAnnual: number;
  employerPF: number;
  employeePF: number;
  professionalTaxMonthly: number;
  professionalTaxAnnual: number;
  incomeTaxMonthly: number;
  incomeTaxAnnual: number;
  netMonthly: number;
  netAnnual: number;
  breakdown: {
    earnings: Record<string, number>;
    deductions: Record<string, number>;
  };
}

export function calculateCTCToInHand(input: CTCInput): CTCResult {
  const {
    ctc,
    basicPercent,
    hraPercent,
    specialAllowancePercent,
    lta,
    bonus,
    pfEmployeePercent,
    pfEmployerPercent,
    professionalTax,
    taxRegime,
    age,
    deductions80C,
    deductions80D,
  } = input;

  const annualCTC = ctc;
  const monthlyCTC = ctc / 12;

  // Calculate components
  const basicAnnual = (annualCTC * basicPercent) / 100;
  const hraAnnual = (annualCTC * hraPercent) / 100;
  const specialAllowanceAnnual = (annualCTC * specialAllowancePercent) / 100;
  const employerPF = (basicAnnual * pfEmployerPercent) / 100;

  // Gross = CTC - Employer PF
  const grossAnnual = annualCTC - employerPF;
  const grossMonthly = grossAnnual / 12;

  // Employee PF
  const employeePF = (basicAnnual * pfEmployeePercent) / 100;
  const employeePFMonthly = employeePF / 12;

  // Professional tax
  const professionalTaxMonthly = professionalTax / 12;

  // Use salary calculator for tax
  const salaryInput: SalaryInput = {
    basic: basicAnnual / 12,
    hra: hraAnnual / 12,
    specialAllowance: specialAllowanceAnnual / 12,
    lta: lta / 12,
    otherAllowances: 0,
    bonus: bonus / 12,
    pfEmployee: employeePFMonthly,
    pfEmployer: employerPF / 12,
    professionalTax,
    taxRegime,
    age,
    deductions80C,
    deductions80D,
    standardDeduction: taxRegime === 'old' ? 50000 : 75000,
    hraExemption: hraAnnual, // Simplified - full HRA as exemption
  };

  const salaryResult = calculateSalary(salaryInput);

  const netMonthly = grossMonthly - employeePFMonthly - professionalTaxMonthly - (salaryResult.totalTax / 12);
  const netAnnual = netMonthly * 12;

  return {
    monthlyCTC,
    annualCTC,
    grossMonthly,
    grossAnnual,
    employerPF: employerPF / 12,
    employeePF: employeePFMonthly,
    professionalTaxMonthly,
    professionalTaxAnnual: professionalTax,
    incomeTaxMonthly: salaryResult.totalTax / 12,
    incomeTaxAnnual: salaryResult.totalTax,
    netMonthly,
    netAnnual,
    breakdown: {
      earnings: {
        basic: basicAnnual / 12,
        hra: hraAnnual / 12,
        specialAllowance: specialAllowanceAnnual / 12,
        lta: lta / 12,
        bonus: bonus / 12,
      },
      deductions: {
        employeePF: employeePFMonthly,
        professionalTax: professionalTaxMonthly,
        incomeTax: salaryResult.totalTax / 12,
      },
    },
  };
}

// EMI Calculator
export interface EMIInput {
  principal: number;
  annualRate: number;
  tenureYears: number;
  tenureMonths: number;
  processingFeePercent: number;
  prepaymentAmount: number;
  prepaymentAfterMonths: number;
}

export interface EMIResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  processingFee: number;
  totalCost: number;
  schedule: Array<{
    month: number;
    emi: number;
    principal: number;
    interest: number;
    balance: number;
  }>;
  prepaymentSavings?: {
    interestSaved: number;
    monthsSaved: number;
    newTenureMonths: number;
  };
}

export function calculateEMI(input: EMIInput): EMIResult {
  const {
    principal,
    annualRate,
    tenureYears,
    tenureMonths,
    processingFeePercent,
    prepaymentAmount,
    prepaymentAfterMonths,
  } = input;

  const totalMonths = tenureYears * 12 + tenureMonths;
  const monthlyRate = annualRate / 100 / 12;

  // EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const processingFee = (principal * processingFeePercent) / 100;
  let totalInterest = 0;
  let balance = principal;
  const schedule = [];

  for (let month = 1; month <= totalMonths; month++) {
    const interest = balance * monthlyRate;
    const principalPaid = emi - interest;
    balance -= principalPaid;
    totalInterest += interest;

    schedule.push({
      month,
      emi: Math.round(emi * 100) / 100,
      principal: Math.round(principalPaid * 100) / 100,
      interest: Math.round(interest * 100) / 100,
      balance: Math.max(0, Math.round(balance * 100) / 100),
    });

    // Handle prepayment
    if (prepaymentAmount > 0 && month === prepaymentAfterMonths) {
      balance -= prepaymentAmount;
      if (balance <= 0) {
        // Loan paid off early
        break;
      }
    }
  }

  const totalPayment = emi * schedule.length;
  const totalCost = totalPayment + processingFee;

  // Calculate prepayment savings if applicable
  let prepaymentSavings;
  if (prepaymentAmount > 0 && prepaymentAfterMonths > 0 && prepaymentAfterMonths < totalMonths) {
    // Recalculate without prepayment for comparison
    let balanceNoPrepay = principal;
    let totalInterestNoPrepay = 0;
    for (let month = 1; month <= totalMonths; month++) {
      const interest = balanceNoPrepay * monthlyRate;
      const principalPaid = emi - interest;
      balanceNoPrepay -= principalPaid;
      totalInterestNoPrepay += interest;
    }

    const interestSaved = totalInterestNoPrepay - totalInterest;
    const monthsSaved = totalMonths - schedule.length;

    prepaymentSavings = {
      interestSaved: Math.round(interestSaved * 100) / 100,
      monthsSaved,
      newTenureMonths: schedule.length,
    };
  }

  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayment: Math.round(totalPayment * 100) / 100,
    processingFee: Math.round(processingFee * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    schedule,
    prepaymentSavings,
  };
}

// Percentage Calculator
export interface PercentageInput {
  type: 'basic' | 'increase' | 'decrease' | 'difference' | 'whatPercent' | 'reverse';
  value1: number;
  value2?: number;
}

export interface PercentageResult {
  result: number;
  formula: string;
  explanation: string;
}

export function calculatePercentage(input: PercentageInput): PercentageResult {
  const { type, value1, value2 = 0 } = input;

  switch (type) {
    case 'basic':
      // What is X% of Y?
      return {
        result: (value1 * value2) / 100,
        formula: `${value1}% × ${value2} = ${((value1 * value2) / 100).toFixed(2)}`,
        explanation: `${value1}% of ${value2} is ${((value1 * value2) / 100).toFixed(2)}`,
      };
    case 'increase':
      // X increased by Y%
      return {
        result: value1 * (1 + value2 / 100),
        formula: `${value1} × (1 + ${value2}%) = ${(value1 * (1 + value2 / 100)).toFixed(2)}`,
        explanation: `${value1} increased by ${value2}% is ${(value1 * (1 + value2 / 100)).toFixed(2)}`,
      };
    case 'decrease':
      // X decreased by Y%
      return {
        result: value1 * (1 - value2 / 100),
        formula: `${value1} × (1 - ${value2}%) = ${(value1 * (1 - value2 / 100)).toFixed(2)}`,
        explanation: `${value1} decreased by ${value2}% is ${(value1 * (1 - value2 / 100)).toFixed(2)}`,
      };
    case 'difference':
      // Percentage difference between X and Y
      const diff = Math.abs(value1 - value2);
      const avg = (value1 + value2) / 2;
      return {
        result: (diff / avg) * 100,
        formula: `|${value1} - ${value2}| ÷ ((${value1} + ${value2}) / 2) × 100 = ${((diff / avg) * 100).toFixed(2)}%`,
        explanation: `Percentage difference between ${value1} and ${value2} is ${((diff / avg) * 100).toFixed(2)}%`,
      };
    case 'whatPercent':
      // X is what percent of Y?
      return {
        result: (value1 / value2) * 100,
        formula: `(${value1} ÷ ${value2}) × 100 = ${((value1 / value2) * 100).toFixed(2)}%`,
        explanation: `${value1} is ${((value1 / value2) * 100).toFixed(2)}% of ${value2}`,
      };
    case 'reverse':
      // X is Y% of what?
      return {
        result: (value1 / value2) * 100,
        formula: `${value1} ÷ ${value2}% = ${((value1 / value2) * 100).toFixed(2)}`,
        explanation: `${value1} is ${value2}% of ${((value1 / value2) * 100).toFixed(2)}`,
      };
    default:
      return { result: 0, formula: '', explanation: '' };
  }
}

// CGPA Converter
export interface CGPAInput {
  type: 'cgpa_to_percentage' | 'percentage_to_cgpa' | 'sgpa_to_cgpa' | 'cgpa_to_gpa4';
  cgpa?: number;
  percentage?: number;
  sgpaArray?: number[];
  creditsArray?: number[];
  scale?: 10 | 4;
}

export interface CGPAResult {
  result: number;
  formula: string;
  explanation: string;
  grade?: string;
}

export function calculateCGPA(input: CGPAInput): CGPAResult {
  const { type } = input;

  switch (type) {
    case 'cgpa_to_percentage': {
      const cgpa = input.cgpa || 0;
      // CBSE formula: CGPA × 9.5
      const percentage = cgpa * 9.5;
      return {
        result: Math.round(percentage * 100) / 100,
        formula: `CGPA × 9.5 = ${cgpa} × 9.5 = ${percentage.toFixed(2)}%`,
        explanation: `Your CGPA of ${cgpa} converts to ${percentage.toFixed(2)}% (CBSE formula: CGPA × 9.5)`,
        grade: getGradeFromCGPA(cgpa),
      };
    }
    case 'percentage_to_cgpa': {
      const percentage = input.percentage || 0;
      // Reverse CBSE formula
      const cgpa = percentage / 9.5;
      return {
        result: Math.round(cgpa * 100) / 100,
        formula: `Percentage ÷ 9.5 = ${percentage} ÷ 9.5 = ${cgpa.toFixed(2)}`,
        explanation: `Your percentage of ${percentage}% converts to CGPA ${cgpa.toFixed(2)} (CBSE formula: Percentage ÷ 9.5)`,
        grade: getGradeFromCGPA(cgpa),
      };
    }
    case 'sgpa_to_cgpa': {
      const sgpaArray = input.sgpaArray || [];
      const creditsArray = input.creditsArray || [];
      if (sgpaArray.length === 0) return { result: 0, formula: '', explanation: 'No SGPA values provided' };
      if (sgpaArray.length !== creditsArray.length) {
        // Assume equal credits
        const avg = sgpaArray.reduce((a, b) => a + b, 0) / sgpaArray.length;
        return {
          result: Math.round(avg * 100) / 100,
          formula: `Average of SGPA values = ${avg.toFixed(2)}`,
          explanation: `Average SGPA across ${sgpaArray.length} semesters is ${avg.toFixed(2)}`,
          grade: getGradeFromCGPA(avg),
        };
      }
      const totalCredits = creditsArray.reduce((a, b) => a + b, 0);
      const weightedSum = sgpaArray.reduce((sum, sgpa, i) => sum + sgpa * creditsArray[i], 0);
      const cgpa = weightedSum / totalCredits;
      return {
        result: Math.round(cgpa * 100) / 100,
        formula: `Σ(SGPA × Credits) ÷ Total Credits = ${weightedSum.toFixed(2)} ÷ ${totalCredits} = ${cgpa.toFixed(2)}`,
        explanation: `Weighted CGPA across ${sgpaArray.length} semesters is ${cgpa.toFixed(2)}`,
        grade: getGradeFromCGPA(cgpa),
      };
    }
    case 'cgpa_to_gpa4': {
      const cgpa = input.cgpa || 0;
      const scale = input.scale || 10;
      // Rough conversion: (CGPA / Max Scale) × 4
      const gpa4 = (cgpa / scale) * 4;
      return {
        result: Math.round(gpa4 * 100) / 100,
        formula: `(CGPA ÷ ${scale}) × 4 = (${cgpa} ÷ ${scale}) × 4 = ${gpa4.toFixed(2)}`,
        explanation: `Your ${scale}-scale CGPA of ${cgpa} converts to approximately ${gpa4.toFixed(2)} on a 4.0 scale`,
      };
    }
    default:
      return { result: 0, formula: '', explanation: '' };
  }
}

function getGradeFromCGPA(cgpa: number): string {
  if (cgpa >= 9.5) return 'A1 (Outstanding)';
  if (cgpa >= 8.5) return 'A2 (Excellent)';
  if (cgpa >= 7.5) return 'B1 (Very Good)';
  if (cgpa >= 6.5) return 'B2 (Good)';
  if (cgpa >= 5.5) return 'C1 (Average)';
  if (cgpa >= 4.5) return 'C2 (Below Average)';
  if (cgpa >= 3.5) return 'D (Pass)';
  return 'E/F (Fail)';
}

// Age Calculator
export interface AgeInput {
  dateOfBirth: Date;
  asOfDate?: Date;
}

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  nextBirthday: Date;
  daysUntilNextBirthday: number;
  zodiacSign: string;
  chineseZodiac: string;
}

export function calculateAge(input: AgeInput): AgeResult {
  const { dateOfBirth, asOfDate = new Date() } = input;
  const dob = new Date(dateOfBirth);
  const asOf = new Date(asOfDate);

  // Reset time components for accurate calculation
  dob.setHours(0, 0, 0, 0);
  asOf.setHours(0, 0, 0, 0);

  let years = asOf.getFullYear() - dob.getFullYear();
  let months = asOf.getMonth() - dob.getMonth();
  let days = asOf.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.floor((asOf.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  // Next birthday
  const thisYearBirthday = new Date(asOf.getFullYear(), dob.getMonth(), dob.getDate());
  const nextBirthday = thisYearBirthday >= asOf ? thisYearBirthday : new Date(asOf.getFullYear() + 1, dob.getMonth(), dob.getDate());
  const daysUntilNextBirthday = Math.ceil((nextBirthday.getTime() - asOf.getTime()) / (1000 * 60 * 60 * 24));

  const zodiacSign = getZodiacSign(dob);
  const chineseZodiac = getChineseZodiac(dob.getFullYear());

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalMonths,
    nextBirthday,
    daysUntilNextBirthday,
    zodiacSign,
    chineseZodiac,
  };
}

function getZodiacSign(date: Date): string {
  const day = date.getDate();
  const month = date.getMonth() + 1;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries ♈';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus ♉';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini ♊';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer ♋';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo ♌';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo ♍';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra ♎';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio ♏';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius ♐';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn ♑';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius ♒';
  return 'Pisces ♓';
}

function getChineseZodiac(year: number): string {
  const signs = ['Rat 🐀', 'Ox 🐂', 'Tiger 🐅', 'Rabbit 🐇', 'Dragon 🐉', 'Snake 🐍', 'Horse 🐎', 'Goat 🐐', 'Monkey 🐒', 'Rooster 🐓', 'Dog 🐕', 'Pig 🐖'];
  return signs[(year - 1900) % 12];
}

// Date Difference Calculator
export interface DateDiffInput {
  startDate: Date;
  endDate: Date;
  includeEndDate?: boolean;
}

export interface DateDiffResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  businessDays: number;
  weekends: number;
}

export function calculateDateDifference(input: DateDiffInput): DateDiffResult {
  const { startDate, endDate, includeEndDate = false } = input;
  const start = new Date(startDate);
  const end = new Date(endDate);

  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  if (start > end) {
    // Swap
    return calculateDateDifference({ startDate: end, endDate: start, includeEndDate });
  }

  const diffTime = end.getTime() - start.getTime() + (includeEndDate ? 24 * 60 * 60 * 1000 : 0);
  const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;
  const totalSeconds = totalMinutes * 60;

  // Years, months, days
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  // Business days and weekends
  let businessDays = 0;
  let weekends = 0;
  const current = new Date(start);
  while (current <= end) {
    const day = current.getDay();
    if (day === 0 || day === 6) weekends++;
    else businessDays++;
    current.setDate(current.getDate() + 1);
  }

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    totalMinutes,
    totalSeconds,
    businessDays,
    weekends,
  };
}

// Formatters
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINRCompact(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(2)} Cr`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(2)} L`;
  if (amount >= 1e3) return `₹${(amount / 1e3).toFixed(2)} K`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}
