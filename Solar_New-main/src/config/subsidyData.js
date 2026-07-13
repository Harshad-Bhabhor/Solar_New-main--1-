// Government Solar Subsidy configuration for Gujarat market
export const subsidyData = {
  schemeName: "PM Surya Ghar Muft Yojana",
  description: "A flagship Central Government scheme aimed at providing free electricity to households in India by installing rooftop solar panels. Households can get up to 300 units of free power monthly and save significantly on bills.",
  benefits: [
    "Reduce monthly electricity bills by up to 90%",
    "Generate up to 300 units of clean, free electricity every month",
    "Sell excess power to Gujarat DISCOMs (PGVCL, DGVCL, MGVCL, UGVCL, Torrent Power) via Net Metering",
    "25-year manufacturer performance warranty on solar panels"
  ],
  eligibility: [
    "Must be a residential property owner in Gujarat",
    "Must have an active electricity connection under any Gujarat DISCOM (PGVCL, UGVCL, DGVCL, MGVCL, Torrent Power, etc.)",
    "Must have a concrete roof or stable structure with shadow-free space (approx. 100 sq. ft. per kW required)",
    "Must not have availed of another solar rooftop subsidy scheme at the same site"
  ],
  requiredDocuments: [
    "Latest Electricity Bill (showing active consumer number)",
    "Aadhaar Card of the property owner",
    "PAN Card of the property owner",
    "Passport size photograph",
    "Copy of latest property tax bill or proof of ownership",
    "Bank passbook or cancelled cheque (for direct subsidy deposit)"
  ],
  process: [
    {
      step: 1,
      title: "Online Registration",
      description: "Apply on the National Rooftop Solar Portal and select 'Solar Energy Solutions Gujarat' as your empanelled vendor."
    },
    {
      step: 2,
      title: "Site Survey & Design",
      description: "Our certified engineers conduct a physical structural audit and prepare a shadow-analysis report."
    },
    {
      step: 3,
      title: "Installation",
      description: "Solis engineers deploy high-efficiency mono PERC half-cut modules and GEDA-approved inverters."
    },
    {
      step: 4,
      title: "Net Metering & Subsidy",
      description: "We handle the bi-directional net-meter integration with your DISCOM. The subsidy is directly credited to your account post-commissioning within 30 days."
    }
  ],
  tiers: [
    { capacity: "1 kW", amount: 30000, details: "For small homes (1-2 BHK) with average monthly consumption of ~100-120 units." },
    { capacity: "2 kW", amount: 60000, details: "For mid-size homes (2-3 BHK) consuming ~200-240 units monthly." },
    { capacity: "3 kW & Above", amount: 78000, details: "For large homes (3+ BHK, ACs, pumps) consuming 300+ units monthly. Maximum subsidy capped at ₹78,000." }
  ],
  disclaimer: "Subsidy amounts are subject to change as per Government of India and Gujarat Government policies. Solar Energy Solutions Gujarat is a certified empanelled solar installer and handles end-to-end documentation for GEDA subsidy approvals.",
  
  // Cost, generation and financial metrics used by the interactive calculator
  calculator: {
    avgCostPerKw: 60000, // Average cost per kW in Gujarat (residential)
    avgUnitsGenPerKwPerMonth: 120, // 1 kW produces approx 120 units per month
    avgTariffPerUnit: 7.25, // Average commercial/residential tariff in Gujarat
    co2OffsetPerKwPerYear: 1.25 // Metric tons of CO2 offset per year per kW
  }
};
