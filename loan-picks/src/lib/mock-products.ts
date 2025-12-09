import { LoanProduct } from "./schemas";

export const mockProducts: LoanProduct[] = [
  {
    id: "6e1b9a6f-31c5-48b5-b282-3c8eb276d1aa",
    product_name: "Aegis Flexi Personal Plus",
    bank: "Aegis Bank",
    loan_type: "personal",
    rate_apr: 11.2,
    min_income: 35000,
    min_credit_score: 680,
    tenure_min_months: 6,
    tenure_max_months: 60,
    processing_fee_pct: 1.5,
    prepayment_allowed: true,
    disbursal_speed: "instant",
    docs_level: "low",
    summary:
      "Zero-collateral personal loan with zero part-prepayment charges and same-day disbursal for salaried customers.",
    faq: [
      {
        question: "Is there a prepayment penalty?",
        answer:
          "No prepayment penalty after 6 EMIs. Part-payment allowed up to 25% of principal every quarter.",
      },
      {
        question: "How fast is disbursal?",
        answer:
          "Typical approval within 2 hours and funds in account within the same business day once e-mandate is signed.",
      },
    ],
    terms: { special: "0% foreclosure fee post 12 months" },
  },
  {
    id: "c3ceba3a-2f93-4a75-8b13-e594b4d7f2b3",
    product_name: "Zenith Grad Propel",
    bank: "Zenith Federal",
    loan_type: "education",
    rate_apr: 9.5,
    min_income: 20000,
    min_credit_score: 650,
    tenure_min_months: 12,
    tenure_max_months: 84,
    processing_fee_pct: 0.75,
    prepayment_allowed: true,
    disbursal_speed: "fast",
    docs_level: "standard",
    summary:
      "Education loan with 12-month moratorium, low documentation, and flexible co-signer rules for international programs.",
    faq: [
      {
        question: "Is a co-signer required?",
        answer:
          "A co-signer is optional for applicants with scores above 700 or with institute tie-ups.",
      },
      {
        question: "Can I prepay during moratorium?",
        answer:
          "Yes, interest-only prepayment is allowed during the moratorium without charges.",
      },
    ],
    terms: { moratorium: "12 months post course completion" },
  },
  {
    id: "5b7463f2-3ab5-4f53-a5b2-c01869a3d22d",
    product_name: "Horizon Green Home Saver",
    bank: "Horizon Housing",
    loan_type: "home",
    rate_apr: 8.35,
    min_income: 50000,
    min_credit_score: 720,
    tenure_min_months: 60,
    tenure_max_months: 360,
    processing_fee_pct: 0.5,
    prepayment_allowed: true,
    disbursal_speed: "standard",
    docs_level: "detailed",
    summary:
      "Eco-friendly home loan with rate discount for energy-efficient properties and step-up EMI options.",
    faq: [
      {
        question: "Do you offer balance transfers?",
        answer:
          "Yes, balance transfers are available with zero processing fee for loans above ₹50L.",
      },
      {
        question: "Any green incentives?",
        answer:
          "Properties with green ratings get an additional 15 bps rate reduction.",
      },
    ],
    terms: { insurance: "Property insurance mandatory" },
  },
  {
    id: "0d4a6ef8-90ab-4c72-97c2-fc44b60e5d1f",
    product_name: "MetroDrive EV Advantage",
    bank: "Metro Finance",
    loan_type: "vehicle",
    rate_apr: 7.9,
    min_income: 28000,
    min_credit_score: 670,
    tenure_min_months: 12,
    tenure_max_months: 84,
    processing_fee_pct: 0.99,
    prepayment_allowed: true,
    disbursal_speed: "fast",
    docs_level: "low",
    summary:
      "Vehicle loan optimized for EVs with 48-hour approval, bundled charger financing, and low documentation.",
    faq: [
      {
        question: "Is down payment mandatory?",
        answer:
          "Minimum 10% down payment is required; higher down payment unlocks rate discounts.",
      },
      {
        question: "Are accessories covered?",
        answer:
          "Yes, EV charger and insurance add-ons up to ₹2L can be financed.",
      },
    ],
    terms: { ltv: "Up to 90% on-road price" },
  },
  {
    id: "23907b27-8850-4b88-a552-8226c3328910",
    product_name: "Nova Lite Credit Line",
    bank: "Nova Bank",
    loan_type: "credit_line",
    rate_apr: 15.4,
    min_income: 25000,
    min_credit_score: 640,
    tenure_min_months: 6,
    tenure_max_months: 48,
    processing_fee_pct: 2.25,
    prepayment_allowed: true,
    disbursal_speed: "instant",
    docs_level: "minimal",
    summary:
      "Reusable credit line with tap-to-withdraw experience, zero drawdown fees, and interest only on utilization.",
    faq: [
      {
        question: "Is there an annual fee?",
        answer: "No annual fee. A one-time processing fee is charged on setup.",
      },
      {
        question: "How do withdrawals work?",
        answer:
          "Withdraw via app; funds reach instantly to your primary account with daily settlement.",
      },
    ],
    terms: { limit: "₹5L to ₹12L based on income and bureau score" },
  },
  {
    id: "f6e2c9fd-3c8c-4e4b-b7b9-74c2c3b4f458",
    product_name: "Unity Debt Reset",
    bank: "Unity Finance",
    loan_type: "debt_consolidation",
    rate_apr: 13.1,
    min_income: 32000,
    min_credit_score: 660,
    tenure_min_months: 12,
    tenure_max_months: 84,
    processing_fee_pct: 1.2,
    prepayment_allowed: false,
    disbursal_speed: "standard",
    docs_level: "standard",
    summary:
      "Debt consolidation loan with bureau cleanup support, EMI alignment to salary cycle, and counseling add-ons.",
    faq: [
      {
        question: "Are top-ups allowed?",
        answer:
          "Top-ups are available after 9 on-time EMIs subject to repayment track.",
      },
      {
        question: "Is prepayment allowed?",
        answer:
          "Full foreclosure allowed after 12 months with a 1% fee. Part-prepayment not available.",
      },
    ],
    terms: { counseling: "Free financial coaching sessions for first 6 months" },
  },
  {
    id: "8a9bd0f3-2cb1-4c69-8cf0-5263cde02d40",
    product_name: "Summit Salary Secure",
    bank: "Summit Bank",
    loan_type: "personal",
    rate_apr: 10.25,
    min_income: 42000,
    min_credit_score: 700,
    tenure_min_months: 12,
    tenure_max_months: 72,
    processing_fee_pct: 1,
    prepayment_allowed: true,
    disbursal_speed: "fast",
    docs_level: "standard",
    summary:
      "Personal loan for salaried professionals with salary > ₹42k and bureau score ≥ 700, offering quick approvals.",
    faq: [
      {
        question: "Do you allow joint applications?",
        answer:
          "Joint applications with a spouse are allowed and can increase the eligible amount.",
      },
    ],
    terms: { eligibility: "Salary above ₹42k with employer tie-ups get 10 bps discount" },
  },
];
