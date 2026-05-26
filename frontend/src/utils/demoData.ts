// Aegis Churn AI - Rich Mock Data & Client-Side Fallback Intelligence Engine

export interface CustomerRecord {
  CustomerID: string;
  Gender: string;
  Tenure: number;
  Contract: string;
  InternetService: string;
  MonthlyCharges: number;
  SupportTickets: number;
  UsageFrequency: string;
  ChurnProbability?: number;
  RiskLevel?: string;
  HealthScore?: number;
}

export interface PredictionResult {
  churn_probability: number;
  risk_level: string;
  health_score: number;
  risk_drivers: Array<{ factor: string; impact: string; description: string }>;
  recommendations: Array<{ title: string; priority: string; action: string; impact: string }>;
}

export interface SimulationResult {
  before: {
    average_churn_probability: number;
    mrr_at_risk: number;
    high_risk_count: number;
    medium_risk_count: number;
  };
  after: {
    average_churn_probability: number;
    mrr_at_risk: number;
    high_risk_count: number;
    medium_risk_count: number;
  };
  financials: {
    mrr_saved: number;
    implementation_cost: number;
    net_roi: number;
    roi_ratio: number;
  };
}

// 1. Core Mock Customer Dataset representing the business base
export const MOCK_CUSTOMERS: CustomerRecord[] = [
  { CustomerID: "CUST-1001", Gender: "Female", Tenure: 5, Contract: "Month-to-month", InternetService: "Fiber optic", MonthlyCharges: 85.50, SupportTickets: 5, UsageFrequency: "Rarely" },
  { CustomerID: "CUST-1002", Gender: "Male", Tenure: 48, Contract: "Two year", InternetService: "DSL", MonthlyCharges: 45.10, SupportTickets: 0, UsageFrequency: "Daily" },
  { CustomerID: "CUST-1003", Gender: "Female", Tenure: 12, Contract: "One year", InternetService: "Fiber optic", MonthlyCharges: 79.95, SupportTickets: 2, UsageFrequency: "Weekly" },
  { CustomerID: "CUST-1004", Gender: "Male", Tenure: 2, Contract: "Month-to-month", InternetService: "Fiber optic", MonthlyCharges: 95.00, SupportTickets: 4, UsageFrequency: "Rarely" },
  { CustomerID: "CUST-1005", Gender: "Female", Tenure: 60, Contract: "Two year", InternetService: "No", MonthlyCharges: 20.15, SupportTickets: 0, UsageFrequency: "Weekly" },
  { CustomerID: "CUST-1006", Gender: "Male", Tenure: 8, Contract: "Month-to-month", InternetService: "DSL", MonthlyCharges: 55.40, SupportTickets: 3, UsageFrequency: "Monthly" },
  { CustomerID: "CUST-1007", Gender: "Female", Tenure: 36, Contract: "One year", InternetService: "Fiber optic", MonthlyCharges: 110.25, SupportTickets: 1, UsageFrequency: "Daily" },
  { CustomerID: "CUST-1008", Gender: "Male", Tenure: 72, Contract: "Two year", InternetService: "Fiber optic", MonthlyCharges: 115.80, SupportTickets: 0, UsageFrequency: "Daily" },
  { CustomerID: "CUST-1009", Gender: "Female", Tenure: 3, Contract: "Month-to-month", InternetService: "No", MonthlyCharges: 19.85, SupportTickets: 1, UsageFrequency: "Monthly" },
  { CustomerID: "CUST-1010", Gender: "Male", Tenure: 15, Contract: "Month-to-month", InternetService: "Fiber optic", MonthlyCharges: 89.90, SupportTickets: 3, UsageFrequency: "Weekly" },
  { CustomerID: "CUST-1011", Gender: "Female", Tenure: 42, Contract: "One year", InternetService: "DSL", MonthlyCharges: 60.30, SupportTickets: 1, UsageFrequency: "Daily" },
  { CustomerID: "CUST-1012", Gender: "Male", Tenure: 1, Contract: "Month-to-month", InternetService: "Fiber optic", MonthlyCharges: 99.40, SupportTickets: 6, UsageFrequency: "Rarely" },
  { CustomerID: "CUST-1013", Gender: "Female", Tenure: 24, Contract: "Two year", InternetService: "DSL", MonthlyCharges: 40.20, SupportTickets: 0, UsageFrequency: "Weekly" },
  { CustomerID: "CUST-1014", Gender: "Male", Tenure: 6, Contract: "Month-to-month", InternetService: "Fiber optic", MonthlyCharges: 74.85, SupportTickets: 2, UsageFrequency: "Monthly" },
  { CustomerID: "CUST-1015", Gender: "Female", Tenure: 55, Contract: "Two year", InternetService: "Fiber optic", MonthlyCharges: 104.90, SupportTickets: 0, UsageFrequency: "Daily" }
];

// Add dynamic entries to have a larger high-fidelity demonstration base
for (let i = 16; i <= 80; i++) {
  const contractTypes = ["Month-to-month", "One year", "Two year"];
  const contract = contractTypes[Math.floor(Math.sin(i) * 1.5 + 1.5) % 3];
  
  const internetTypes = ["DSL", "Fiber optic", "No"];
  const internet = internetTypes[Math.floor(Math.cos(i) * 1.5 + 1.5) % 3];
  
  const usageTypes = ["Daily", "Weekly", "Monthly", "Rarely"];
  const usage = usageTypes[Math.floor(Math.sin(i * 3) * 2 + 2) % 4];
  
  const tickets = Math.floor(Math.max(0, Math.sin(i) * 3 + (contract === "Month-to-month" ? 2 : 0.5)));
  const tenure = Math.floor((Math.abs(Math.sin(i * 2)) * 60) + 1);
  const baseCharge = internet === "Fiber optic" ? 85 : internet === "DSL" ? 50 : 20;
  const charge = Math.round((baseCharge + (Math.sin(i * 4) * 15)) * 100) / 100;
  
  MOCK_CUSTOMERS.push({
    CustomerID: `CUST-${1000 + i}`,
    Gender: i % 2 === 0 ? "Male" : "Female",
    Tenure: tenure,
    Contract: contract,
    InternetService: internet,
    MonthlyCharges: Math.max(charge, 18.90),
    SupportTickets: Math.min(tickets, 9),
    UsageFrequency: usage
  });
}

// 2. High-Fidelity Client-side Math Engine replicating the ML model weights
export function predictClientFallback(customer: CustomerRecord): PredictionResult {
  // Score mapping identical to Scikit-Learn logic
  let baseOdds = -1.6;
  
  // Tenure decreases risk
  baseOdds -= 0.045 * customer.Tenure;
  
  // Contract modifications
  if (customer.Contract === "Month-to-month") {
    baseOdds += 1.35;
  } else if (customer.Contract === "Two year") {
    baseOdds -= 0.85;
  } else if (customer.Contract === "One year") {
    baseOdds -= 0.30;
  }
  
  // Support Tickets raised
  baseOdds += 0.55 * customer.SupportTickets;
  
  // Usage frequency adjustments
  if (customer.UsageFrequency === "Rarely") {
    baseOdds += 0.90;
  } else if (customer.UsageFrequency === "Daily") {
    baseOdds -= 0.60;
  }
  
  // Internet connection type correlation
  if (customer.InternetService === "Fiber optic") {
    baseOdds += 0.40;
  }
  
  // Pricing sensitivity
  baseOdds += 0.008 * (customer.MonthlyCharges - 60);

  // Logistic function to compute probability
  const prob = 1 / (1 + Math.exp(-baseOdds));
  
  let riskLevel = "Low";
  if (prob >= 0.70) {
    riskLevel = "High";
  } else if (prob >= 0.30) {
    riskLevel = "Medium";
  }
  
  // Drivers Analysis
  const risk_drivers: Array<{ factor: string; impact: string; description: string }> = [];
  
  if (customer.Contract === "Month-to-month") {
    risk_drivers.push({
      factor: "Month-to-Month Contract",
      impact: "high_positive",
      description: "Subscribing without long-term commitment raises churn likelihood by 35%."
    });
  } else if (customer.Contract === "Two year") {
    risk_drivers.push({
      factor: "Two-Year Lock-In",
      impact: "high_negative",
      description: "Long-term contract loyalty profile reduces churn probability by 25%."
    });
  }
  
  if (customer.SupportTickets >= 4) {
    risk_drivers.push({
      factor: "Critical Support Activity",
      impact: "high_positive",
      description: `Extremely high support tickets (${customer.SupportTickets} in last 30d) indicate severe operational friction.`
    });
  } else if (customer.SupportTickets >= 2) {
    risk_drivers.push({
      factor: "Moderate Support Overhead",
      impact: "medium_positive",
      description: `Customer opened ${customer.SupportTickets} tickets recently, indicating potential product difficulties.`
    });
  } else if (customer.SupportTickets === 0) {
    risk_drivers.push({
      factor: "Zero Ticket Friction",
      impact: "medium_negative",
      description: "Zero recent support issues correlate with frictionless platform usage."
    });
  }
  
  if (customer.Tenure <= 6) {
    risk_drivers.push({
      factor: "Early Lifecycle Customer",
      impact: "medium_positive",
      description: `Tenure is only ${customer.Tenure} months. Early lifecycle stages carry elevated churn vulnerability.`
    });
  } else if (customer.Tenure >= 24) {
    risk_drivers.push({
      factor: "Established Tenure",
      impact: "high_negative",
      description: `Long standing tenure of ${customer.Tenure} months represents high retention and platform integration.`
    });
  }
  
  if (customer.UsageFrequency === "Rarely") {
    risk_drivers.push({
      factor: "Low Core App Activity",
      impact: "high_positive",
      description: "Rare logins signal active platform disengagement and loss of business value."
    });
  } else if (customer.UsageFrequency === "Daily") {
    risk_drivers.push({
      factor: "Power User Activity Profile",
      impact: "high_negative",
      description: "Daily active usage establishes high product habituation and core product value."
    });
  }
  
  if (customer.MonthlyCharges >= 90) {
    risk_drivers.push({
      factor: "High Premium Account Expense",
      impact: "medium_positive",
      description: `Premium tier bill rate (₹${customer.MonthlyCharges}/mo) heightens price sensitivity.`
    });
  }
  
  // Recommendations List
  const recommendations: Array<{ title: string; priority: string; action: string; impact: string }> = [];
  
  if (customer.SupportTickets >= 3) {
    recommendations.push({
      title: "Immediate Customer Success Outreach",
      priority: "Critical",
      action: `Assign a senior customer success manager to perform a check-in call within 24 hours. The customer has ${customer.SupportTickets} active tickets.`,
      impact: "Can reduce churn risk by up to 40% by resolving pending tickets."
    });
  }
  
  if (customer.Contract === "Month-to-month") {
    recommendations.push({
      title: "Transition to Annual Contract Offer",
      priority: prob >= 0.5 ? "High" : "Medium",
      action: "Email a loyalty discount proposal: offer a 15% discount on a 1-year contract transition.",
      impact: "Will lock in recurring revenue and instantly drop tenure-based churn risk."
    });
  }
  
  if (customer.UsageFrequency === "Rarely" || customer.UsageFrequency === "Monthly") {
    recommendations.push({
      title: "Core Engagement Trigger Campaign",
      priority: "Medium",
      action: "Trigger specialized feature walk-through webinars and email training templates.",
      impact: "Drives core product reactivation, increasing daily usage stickiness."
    });
  }
  
  if (recommendations.length === 0) {
    recommendations.push({
      title: "Loyalty Program Appreciation",
      priority: "Low",
      action: "Incorporate in the quarterly loyalty sweepstakes or send exclusive feature preview invitations.",
      impact: "Maintains high satisfaction levels without any active commercial cost."
    });
  }

  return {
    churn_probability: Math.round(prob * 10000) / 10000,
    risk_level: riskLevel,
    health_score: Math.round((1 - prob) * 1000) / 10,
    risk_drivers,
    recommendations
  };
}

// 3. Batch Scoring engine in Client-side
export function batchScoreClient(records: CustomerRecord[]) {
  const scored = records.map(c => {
    const res = predictClientFallback(c);
    return {
      ...c,
      ChurnProbability: res.churn_probability,
      RiskLevel: res.risk_level,
      HealthScore: res.health_score
    };
  });
  
  const total = scored.length;
  const high = scored.filter(c => c.RiskLevel === "High").length;
  const med = scored.filter(c => c.RiskLevel === "Medium").length;
  const low = scored.filter(c => c.RiskLevel === "Low").length;
  const totalMRR = scored.reduce((sum, c) => sum + c.MonthlyCharges, 0);
  
  // Weighted MRR exposure: 100% of High risk MRR + 40% of Medium risk MRR
  const mrrHigh = scored.filter(c => c.RiskLevel === "High").reduce((sum, c) => sum + c.MonthlyCharges, 0);
  const mrrMed = scored.filter(c => c.RiskLevel === "Medium").reduce((sum, c) => sum + c.MonthlyCharges, 0);
  const mrrAtRisk = mrrHigh + (mrrMed * 0.4);
  
  const avgHealth = scored.reduce((sum, c) => sum + (c.HealthScore || 0), 0) / total;
  const avgProb = scored.reduce((sum, c) => sum + (c.ChurnProbability || 0), 0) / total;
  
  return {
    summary: {
      total_customers: total,
      high_risk_count: high,
      medium_risk_count: med,
      low_risk_count: low,
      average_churn_probability: Math.round(avgProb * 10000) / 10000,
      average_health_score: Math.round(avgHealth * 10) / 10,
      total_mrr: Math.round(totalMRR * 100) / 100,
      mrr_at_risk: Math.round(mrrAtRisk * 100) / 100
    },
    customers: scored
  };
}

// 4. Client-side Simulation Engine replicating FastAPI logic
export function simulateClientFallback(records: CustomerRecord[], config: { upgrade_support: boolean; apply_discount: boolean; cs_outreach: boolean }): SimulationResult {
  const scoredBefore = batchScoreClient(records);
  
  // Clone original records to run sandbox changes
  const sandboxRecords = JSON.parse(JSON.stringify(records));
  
  let costSupport = 0;
  let costDiscount = 0;
  let costOutreach = 0;
  
  sandboxRecords.forEach((c: CustomerRecord, idx: number) => {
    const probBefore = scoredBefore.customers[idx].ChurnProbability || 0.1;
    
    // Support upgrade
    if (config.upgrade_support) {
      if (c.SupportTickets >= 3) {
        costSupport += 15.0; // Upgrade enrollment cost
        c.InternetService = "DSL"; // Simulates internet assistance
        c.SupportTickets = Math.max(c.SupportTickets - 2, 0); // Drop active complaints
      }
    }
    
    // Loyalty discount
    if (config.apply_discount) {
      if (c.Contract === "Month-to-month" && c.SupportTickets >= 2) {
        costDiscount += c.MonthlyCharges * 0.15; // 15% discount cost
        c.MonthlyCharges = Math.round(c.MonthlyCharges * 0.85 * 100) / 100;
        c.Contract = "One year"; // Switched to stable tier
      }
    }
    
    // Customer Success Outreach
    if (config.cs_outreach) {
      if (probBefore >= 0.30) {
        costOutreach += 10.0; //CS consultation hours cost
        c.UsageFrequency = "Daily"; // Uplift engagement
        c.SupportTickets = Math.max(c.SupportTickets - 1, 0);
      }
    }
  });
  
  const scoredAfter = batchScoreClient(sandboxRecords);
  
  const mrrSaved = Math.max(scoredBefore.summary.mrr_at_risk - scoredAfter.summary.mrr_at_risk, 0);
  const totalCost = costSupport + costDiscount + costOutreach;
  const netROI = mrrSaved - totalCost;
  const roiRatio = totalCost > 0 ? (mrrSaved / totalCost) * 100 : 0;
  
  return {
    before: {
      average_churn_probability: scoredBefore.summary.average_churn_probability,
      mrr_at_risk: scoredBefore.summary.mrr_at_risk,
      high_risk_count: scoredBefore.summary.high_risk_count,
      medium_risk_count: scoredBefore.summary.medium_risk_count
    },
    after: {
      average_churn_probability: scoredAfter.summary.average_churn_probability,
      mrr_at_risk: scoredAfter.summary.mrr_at_risk,
      high_risk_count: scoredAfter.summary.high_risk_count,
      medium_risk_count: scoredAfter.summary.medium_risk_count
    },
    financials: {
      mrr_saved: Math.round(mrrSaved * 100) / 100,
      implementation_cost: Math.round(totalCost * 100) / 100,
      net_roi: Math.round(netROI * 100) / 100,
      roi_ratio: Math.round(roiRatio * 10) / 10
    }
  };
}
