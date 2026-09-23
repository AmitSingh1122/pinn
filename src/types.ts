export interface PostOffice {
  Name: string;
  Description?: string;
  BranchType: string;
  DeliveryStatus: 'Delivery' | 'Non-Delivery' | string;
  Circle: string;
  District: string;
  Division: string;
  Region: string;
  Block?: string;
  State: string;
  Country: string;
  Pincode: string;
}

export interface ApiPincodeResponseItem {
  Message: string;
  Status: 'Success' | 'Error';
  PostOffice: PostOffice[] | null;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  type: 'pincode' | 'postoffice' | 'state';
  timestamp: number;
  resultCount: number;
}

export interface BookmarkItem {
  pincode: string;
  officeName: string;
  district: string;
  state: string;
  branchType: string;
  deliveryStatus: string;
  savedAt: number;
}

export interface PostalZoneInfo {
  zoneNumber: number;
  name: string;
  nameHindi: string;
  coverage: string;
  states: string[];
  startingDigits: string[];
}

export interface PincodeBreakdown {
  digit1: { value: string; label: string; description: string };
  digit2: { value: string; label: string; description: string };
  digit3: { value: string; label: string; description: string };
  digits4to6: { value: string; label: string; description: string };
}
