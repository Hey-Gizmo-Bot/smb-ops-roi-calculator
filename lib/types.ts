export interface Assessment {
  // Basic Info
  'Client Slug': string
  'Client Name': string
  'Date': string
  'Annual Revenue': number
  'Monthly Revenue': number
  'Average Job Value': number
  'Owner Hourly Rate': number
  
  // Call Data
  'Calls Per Week': number
  'Missed Calls Per Week': number
  'Missed Calls Per Year': number
  'Conversion Rate': number
  'Missed Jobs Per Year': number
  'Missed Calls Cost': number
  
  // Payment Data
  'Current Time To Payment (Days)': number
  'Target Time To Payment (Days)': number
  'Payment Delay (Days)': number
  'Outstanding Balance': number
  'Opportunity Cost Percent': number
  'Cash Flow Drag Cost': number
  
  // Busywork Data
  'Admin Hours Per Week': number
  'Admin Hours Per Year': number
  'Wasted Time Cost': number
  
  // No-Show Data
  'No-Shows Per Month': number
  'No-Shows Per Year': number
  'Lost Revenue Per No-Show': number
  'No-Show Cost': number
  
  // Review Data
  'Current Reviews Per Month': number
  'Target Reviews Per Month': number
  'Review Gap Per Month': number
  'Review Gap Per Year': number
  'Jobs Per Review': number
  'Jobs Lost Per Year': number
  'Review Gap Cost': number
  
  // Totals
  'Total Annual Waste': number
  
  // Solution
  'Recommended Package': 'Voice Agent' | 'The Ops Stack' | 'Enterprise Ops'
  'Monthly Investment': number
  'Annual Investment': number
  'Expected Recovery Percent': number
  'Annual Value Recovered': number
  'Net Benefit (Year 1)': number
  'ROI Percent': number
  'Payback (Days)': number
}

export interface WasteCategory {
  name: string
  cost: number
  icon: string
  description: string
  details: {
    label: string
    value: string | number
  }[]
}
