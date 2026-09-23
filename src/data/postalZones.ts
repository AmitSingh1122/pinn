import { PostalZoneInfo, PincodeBreakdown } from '../types';

export const POSTAL_ZONES: PostalZoneInfo[] = [
  {
    zoneNumber: 1,
    name: 'Northern Zone 1',
    nameHindi: 'उत्तरी क्षेत्र 1',
    coverage: 'Delhi, Haryana, Punjab, Himachal Pradesh, Jammu & Kashmir, Ladakh, Chandigarh',
    states: ['Delhi', 'Haryana', 'Punjab', 'Himachal Pradesh', 'Jammu and Kashmir', 'Ladakh', 'Chandigarh'],
    startingDigits: ['11', '12', '13', '14', '15', '16', '17', '18', '19'],
  },
  {
    zoneNumber: 2,
    name: 'Northern Zone 2',
    nameHindi: 'उत्तरी क्षेत्र 2',
    coverage: 'Uttar Pradesh, Uttarakhand',
    states: ['Uttar Pradesh', 'Uttarakhand'],
    startingDigits: ['20', '21', '22', '23', '24', '25', '26', '27', '28'],
  },
  {
    zoneNumber: 3,
    name: 'Western Zone 1',
    nameHindi: 'पश्चिमी क्षेत्र 1',
    coverage: 'Rajasthan, Gujarat, Daman & Diu, Dadra & Nagar Haveli',
    states: ['Rajasthan', 'Gujarat', 'Dadra and Nagar Haveli and Daman and Diu'],
    startingDigits: ['30', '31', '32', '33', '34', '36', '37', '38', '39'],
  },
  {
    zoneNumber: 4,
    name: 'Western Zone 2',
    nameHindi: 'पश्चिमी क्षेत्र 2',
    coverage: 'Maharashtra, Goa, Madhya Pradesh, Chhattisgarh',
    states: ['Maharashtra', 'Goa', 'Madhya Pradesh', 'Chhattisgarh'],
    startingDigits: ['40', '41', '42', '43', '44', '45', '46', '47', '48', '49'],
  },
  {
    zoneNumber: 5,
    name: 'Southern Zone 1',
    nameHindi: 'दक्षिणी क्षेत्र 1',
    coverage: 'Andhra Pradesh, Telangana, Karnataka',
    states: ['Andhra Pradesh', 'Telangana', 'Karnataka'],
    startingDigits: ['50', '51', '52', '53', '56', '57', '58', '59'],
  },
  {
    zoneNumber: 6,
    name: 'Southern Zone 2',
    nameHindi: 'दक्षिणी क्षेत्र 2',
    coverage: 'Tamil Nadu, Kerala, Puducherry, Lakshadweep',
    states: ['Tamil Nadu', 'Kerala', 'Puducherry', 'Lakshadweep'],
    startingDigits: ['60', '61', '62', '63', '64', '67', '68', '69'],
  },
  {
    zoneNumber: 7,
    name: 'Eastern Zone 1',
    nameHindi: 'पूर्वी क्षेत्र 1',
    coverage: 'West Bengal, Odisha, Assam, Sikkim, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, Meghalaya, Andaman & Nicobar',
    states: ['West Bengal', 'Odisha', 'Assam', 'Sikkim', 'Meghalaya', 'Tripura', 'Mizoram', 'Manipur', 'Nagaland', 'Arunachal Pradesh', 'Andaman and Nicobar Islands'],
    startingDigits: ['70', '71', '72', '73', '74', '75', '76', '77', '78', '79'],
  },
  {
    zoneNumber: 8,
    name: 'Eastern Zone 2',
    nameHindi: 'पूर्वी क्षेत्र 2',
    coverage: 'Bihar, Jharkhand',
    states: ['Bihar', 'Jharkhand'],
    startingDigits: ['80', '81', '82', '83', '84', '85'],
  },
  {
    zoneNumber: 9,
    name: 'Army Postal Service (APS)',
    nameHindi: 'सेना डाक सेवा (APS)',
    coverage: 'Field Post Offices (FPO) across India (56 APO & 99 APO)',
    states: ['Military Postal Service'],
    startingDigits: ['90', '91', '92', '93', '94', '95', '96', '97', '98', '99'],
  },
];

export const STATES_AND_PREFIXES: { state: string; prefixRange: string; defaultPin: string; capital: string }[] = [
  { state: 'Andhra Pradesh', prefixRange: '51xxxx – 53xxxx', defaultPin: '520001', capital: 'Amaravati / Vijayawada' },
  { state: 'Arunachal Pradesh', prefixRange: '79xxxx', defaultPin: '791111', capital: 'Itanagar' },
  { state: 'Assam', prefixRange: '78xxxx', defaultPin: '781001', capital: 'Guwahati' },
  { state: 'Bihar', prefixRange: '80xxxx – 85xxxx', defaultPin: '800001', capital: 'Patna' },
  { state: 'Chandigarh', prefixRange: '16xxxx', defaultPin: '160017', capital: 'Chandigarh' },
  { state: 'Chhattisgarh', prefixRange: '49xxxx', defaultPin: '492001', capital: 'Raipur' },
  { state: 'Delhi', prefixRange: '11xxxx', defaultPin: '110001', capital: 'New Delhi' },
  { state: 'Goa', prefixRange: '403xxx', defaultPin: '403001', capital: 'Panaji' },
  { state: 'Gujarat', prefixRange: '36xxxx – 39xxxx', defaultPin: '380001', capital: 'Ahmedabad / Gandhinagar' },
  { state: 'Haryana', prefixRange: '12xxxx – 13xxxx', defaultPin: '122001', capital: 'Gurugram / Ambala' },
  { state: 'Himachal Pradesh', prefixRange: '17xxxx', defaultPin: '171001', capital: 'Shimla' },
  { state: 'Jammu and Kashmir', prefixRange: '18xxxx – 19xxxx', defaultPin: '190001', capital: 'Srinagar / Jammu' },
  { state: 'Jharkhand', prefixRange: '81xxxx – 83xxxx', defaultPin: '834001', capital: 'Ranchi' },
  { state: 'Karnataka', prefixRange: '56xxxx – 59xxxx', defaultPin: '560001', capital: 'Bengaluru' },
  { state: 'Kerala', prefixRange: '67xxxx – 69xxxx', defaultPin: '695001', capital: 'Thiruvananthapuram' },
  { state: 'Ladakh', prefixRange: '194xxx', defaultPin: '194101', capital: 'Leh' },
  { state: 'Madhya Pradesh', prefixRange: '45xxxx – 48xxxx', defaultPin: '462001', capital: 'Bhopal / Indore' },
  { state: 'Maharashtra', prefixRange: '40xxxx – 44xxxx', defaultPin: '400001', capital: 'Mumbai' },
  { state: 'Manipur', prefixRange: '795xxx', defaultPin: '795001', capital: 'Imphal' },
  { state: 'Meghalaya', prefixRange: '793xxx', defaultPin: '793001', capital: 'Shillong' },
  { state: 'Mizoram', prefixRange: '796xxx', defaultPin: '796001', capital: 'Aizawl' },
  { state: 'Nagaland', prefixRange: '797xxx', defaultPin: '797001', capital: 'Kohima' },
  { state: 'Odisha', prefixRange: '75xxxx – 77xxxx', defaultPin: '751001', capital: 'Bhubaneswar' },
  { state: 'Punjab', prefixRange: '14xxxx – 15xxxx', defaultPin: '141001', capital: 'Ludhiana / Amritsar' },
  { state: 'Rajasthan', prefixRange: '30xxxx – 34xxxx', defaultPin: '302001', capital: 'Jaipur' },
  { state: 'Sikkim', prefixRange: '737xxx', defaultPin: '737101', capital: 'Gangtok' },
  { state: 'Tamil Nadu', prefixRange: '60xxxx – 64xxxx', defaultPin: '600001', capital: 'Chennai' },
  { state: 'Telangana', prefixRange: '50xxxx', defaultPin: '500001', capital: 'Hyderabad' },
  { state: 'Tripura', prefixRange: '799xxx', defaultPin: '799001', capital: 'Agartala' },
  { state: 'Uttar Pradesh', prefixRange: '20xxxx – 28xxxx', defaultPin: '226001', capital: 'Lucknow / Noida' },
  { state: 'Uttarakhand', prefixRange: '24xxxx – 26xxxx', defaultPin: '248001', capital: 'Dehradun' },
  { state: 'West Bengal', prefixRange: '70xxxx – 74xxxx', defaultPin: '700001', capital: 'Kolkata' },
];

export function decodePincode(pincode: string): PincodeBreakdown | null {
  if (!pincode || pincode.length !== 6 || !/^\d{6}$/.test(pincode)) {
    return null;
  }

  const d1 = pincode[0];
  const d2 = pincode[1];
  const d3 = pincode[2];
  const d4to6 = pincode.slice(3);

  const zone = POSTAL_ZONES.find((z) => z.zoneNumber.toString() === d1);
  const zoneName = zone ? zone.name : `Postal Zone ${d1}`;
  const zoneDesc = zone ? zone.coverage : 'General Postal Zone';

  const prefix2 = pincode.slice(0, 2);
  let subzoneDesc = `Sub-region / Circle code (${prefix2})`;
  const matchedState = STATES_AND_PREFIXES.find((s) => s.prefixRange.includes(prefix2));
  if (matchedState) {
    subzoneDesc = `${matchedState.state} Postal Circle`;
  }

  return {
    digit1: {
      value: d1,
      label: 'Zone (क्षेत्र)',
      description: `${zoneName}: ${zoneDesc}`,
    },
    digit2: {
      value: d2,
      label: 'Sub-Zone (उप-क्षेत्र)',
      description: subzoneDesc,
    },
    digit3: {
      value: d3,
      label: 'Sorting District (छंटाई जिला)',
      description: `District Sorting Hub code ${d1}${d2}${d3}`,
    },
    digits4to6: {
      value: d4to6,
      label: 'Post Office (वितरण डाकघर)',
      description: `Specific Delivery Post Office router ID (#${d4to6})`,
    },
  };
}
