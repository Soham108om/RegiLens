export const STATE_CODE_NAMES = {
  MH: 'Maharashtra',
  DL: 'Delhi',
  KA: 'Karnataka',
  TN: 'Tamil Nadu',
  GJ: 'Gujarat',
  UP: 'Uttar Pradesh',
  WB: 'West Bengal',
  TG: 'Telangana',
  TS: 'Telangana',
  AP: 'Andhra Pradesh',
  RJ: 'Rajasthan',
  KL: 'Kerala',
  HR: 'Haryana',
  PB: 'Punjab',
  MP: 'Madhya Pradesh',
  BR: 'Bihar',
  OR: 'Odisha',
  OD: 'Odisha',
  JH: 'Jharkhand',
  CT: 'Chhattisgarh',
  CG: 'Chhattisgarh',
  AS: 'Assam',
  UT: 'Uttarakhand',
  UK: 'Uttarakhand',
  HP: 'Himachal Pradesh',
  JK: 'Jammu & Kashmir',
  LA: 'Ladakh',
  GA: 'Goa',
  CH: 'Chandigarh',
  PY: 'Puducherry',
  TR: 'Tripura',
  ML: 'Meghalaya',
  MN: 'Manipur',
  NL: 'Nagaland',
  AR: 'Arunachal Pradesh',
  MZ: 'Mizoram',
  SK: 'Sikkim',
  AN: 'Andaman & Nicobar Islands',
  DN: 'Dadra & Nagar Haveli',
  DD: 'Daman & Diu',
  LD: 'Lakshadweep',
} as const

export const COMPANY_CLASSIFICATION_NAMES = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  NPL: 'Not-for-Profit / Section 8 Company',
  ULL: 'Unlimited Liability (Public)',
  ULT: 'Unlimited Liability (Private)',
  FTC: 'Foreign Company',
  GAP: 'General Association (Public)',
  GAT: 'General Association (Private)',
  FLC: 'Financial Lease Company',
} as const

export function getStateName(code: string): string | undefined {
  return STATE_CODE_NAMES[code as keyof typeof STATE_CODE_NAMES]
}

export function getCompanyClassificationName(code: string): string | undefined {
  return COMPANY_CLASSIFICATION_NAMES[code as keyof typeof COMPANY_CLASSIFICATION_NAMES]
}
