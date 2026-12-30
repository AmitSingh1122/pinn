export interface StateOptionItem {
  name: string;
  stateCode?: string;
  cities?: string[];
}

/**
 * Curated fallback states and cities for major countries in case the live
 * states/cities directory API is unreachable or slow.
 */
export const WORLD_STATES_FALLBACK: Record<string, StateOptionItem[]> = {
  US: [
    { name: 'California', stateCode: 'CA', cities: ['Los Angeles', 'San Francisco', 'San Diego', 'San Jose', 'Sacramento', 'Beverly Hills'] },
    { name: 'New York', stateCode: 'NY', cities: ['New York', 'Brooklyn', 'Buffalo', 'Albany', 'Rochester', 'Syracuse'] },
    { name: 'Texas', stateCode: 'TX', cities: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth', 'El Paso'] },
    { name: 'Florida', stateCode: 'FL', cities: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale'] },
    { name: 'Illinois', stateCode: 'IL', cities: ['Chicago', 'Aurora', 'Naperville', 'Springfield', 'Peoria'] },
    { name: 'Washington', stateCode: 'WA', cities: ['Seattle', 'Bellevue', 'Tacoma', 'Spokane', 'Redmond'] },
    { name: 'Massachusetts', stateCode: 'MA', cities: ['Boston', 'Cambridge', 'Worcester', 'Springfield'] },
    { name: 'New Jersey', stateCode: 'NJ', cities: ['Newark', 'Jersey City', 'Princeton', 'Edison', 'Trenton'] },
    { name: 'Pennsylvania', stateCode: 'PA', cities: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Harrisburg'] },
    { name: 'Georgia', stateCode: 'GA', cities: ['Atlanta', 'Savannah', 'Augusta', 'Columbus'] },
  ],
  GB: [
    { name: 'England', stateCode: 'ENG', cities: ['London', 'Manchester', 'Birmingham', 'Liverpool', 'Leeds', 'Bristol', 'Oxford', 'Cambridge'] },
    { name: 'Scotland', stateCode: 'SCT', cities: ['Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee', 'Inverness'] },
    { name: 'Wales', stateCode: 'WLS', cities: ['Cardiff', 'Swansea', 'Newport', 'Wrexham'] },
    { name: 'Northern Ireland', stateCode: 'NIR', cities: ['Belfast', 'Londonderry', 'Lisburn', 'Newry'] },
  ],
  CA: [
    { name: 'Ontario', stateCode: 'ON', cities: ['Toronto', 'Ottawa', 'Mississauga', 'Brampton', 'Hamilton', 'London'] },
    { name: 'British Columbia', stateCode: 'BC', cities: ['Vancouver', 'Victoria', 'Surrey', 'Burnaby', 'Kelowna'] },
    { name: 'Quebec', stateCode: 'QC', cities: ['Montreal', 'Quebec City', 'Laval', 'Gatineau'] },
    { name: 'Alberta', stateCode: 'AB', cities: ['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge'] },
    { name: 'Manitoba', stateCode: 'MB', cities: ['Winnipeg', 'Brandon'] },
  ],
  AU: [
    { name: 'New South Wales', stateCode: 'NSW', cities: ['Sydney', 'Newcastle', 'Wollongong', 'Parramatta'] },
    { name: 'Victoria', stateCode: 'VIC', cities: ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo'] },
    { name: 'Queensland', stateCode: 'QLD', cities: ['Brisbane', 'Gold Coast', 'Cairns', 'Townsville'] },
    { name: 'Western Australia', stateCode: 'WA', cities: ['Perth', 'Fremantle', 'Bunbury'] },
    { name: 'South Australia', stateCode: 'SA', cities: ['Adelaide', 'Mount Gambier'] },
  ],
  DE: [
    { name: 'Berlin', stateCode: 'BE', cities: ['Berlin'] },
    { name: 'Bavaria', stateCode: 'BY', cities: ['Munich', 'Nuremberg', 'Augsburg', 'Regensburg'] },
    { name: 'North Rhine-Westphalia', stateCode: 'NW', cities: ['Cologne', 'Düsseldorf', 'Dortmund', 'Essen', 'Bonn'] },
    { name: 'Hesse', stateCode: 'HE', cities: ['Frankfurt', 'Wiesbaden', 'Kassel', 'Darmstadt'] },
    { name: 'Hamburg', stateCode: 'HH', cities: ['Hamburg'] },
    { name: 'Baden-Württemberg', stateCode: 'BW', cities: ['Stuttgart', 'Karlsruhe', 'Heidelberg', 'Mannheim'] },
  ],
  FR: [
    { name: 'Île-de-France', stateCode: 'IDF', cities: ['Paris', 'Versailles', 'Boulogne-Billancourt', 'Saint-Denis'] },
    { name: 'Auvergne-Rhône-Alpes', stateCode: 'ARA', cities: ['Lyon', 'Grenoble', 'Annecy', 'Clermont-Ferrand'] },
    { name: "Provence-Alpes-Côte d'Azur", stateCode: 'PAC', cities: ['Marseille', 'Nice', 'Toulon', 'Cannes'] },
    { name: 'Occitanie', stateCode: 'OCC', cities: ['Toulouse', 'Montpellier', 'Nîmes'] },
    { name: 'Nouvelle-Aquitaine', stateCode: 'NAQ', cities: ['Bordeaux', 'Limoges', 'Poitiers'] },
  ],
  JP: [
    { name: 'Tokyo', stateCode: '13', cities: ['Tokyo', 'Shinjuku', 'Shibuya', 'Chiyoda', 'Minato'] },
    { name: 'Osaka', stateCode: '27', cities: ['Osaka', 'Sakai', 'Higashiosaka'] },
    { name: 'Kyoto', stateCode: '26', cities: ['Kyoto', 'Uji'] },
    { name: 'Kanagawa', stateCode: '14', cities: ['Yokohama', 'Kawasaki', 'Kamakura'] },
    { name: 'Aichi', stateCode: '23', cities: ['Nagoya', 'Toyota'] },
  ],
  AE: [
    { name: 'Dubai', cities: ['Dubai', 'Deira', 'Bur Dubai', 'Jumeirah', 'Dubai Marina', 'Downtown Dubai'] },
    { name: 'Abu Dhabi', cities: ['Abu Dhabi', 'Al Ain', 'Yas Island', 'Khalifa City'] },
    { name: 'Sharjah', cities: ['Sharjah', 'Al Majaz', 'Al Nahda'] },
    { name: 'Ajman', cities: ['Ajman'] },
    { name: 'Ras Al Khaimah', cities: ['Ras Al Khaimah'] },
  ],
  PK: [
    { name: 'Punjab', cities: ['Lahore', 'Rawalpindi', 'Faisalabad', 'Multan', 'Gujranwala', 'Sialkot'] },
    { name: 'Sindh', cities: ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana'] },
    { name: 'Islamabad Capital Territory', cities: ['Islamabad'] },
    { name: 'Khyber Pakhtunkhwa', cities: ['Peshawar', 'Abbottabad', 'Mardan', 'Swat'] },
    { name: 'Balochistan', cities: ['Quetta', 'Gwadar'] },
  ],
  BD: [
    { name: 'Dhaka Division', cities: ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail'] },
    { name: 'Chattogram Division', cities: ['Chattogram', "Cox's Bazar", 'Cumilla'] },
    { name: 'Rajshahi Division', cities: ['Rajshahi', 'Bogura', 'Pabna'] },
    { name: 'Khulna Division', cities: ['Khulna', 'Jashore'] },
    { name: 'Sylhet Division', cities: ['Sylhet', 'Moulvibazar'] },
  ],
  NP: [
    { name: 'Bagmati Province', cities: ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Chitwan', 'Hetauda'] },
    { name: 'Gandaki Province', cities: ['Pokhara', 'Baglung', 'Gorkha'] },
    { name: 'Lumbini Province', cities: ['Butwal', 'Bhairahawa', 'Nepalgunj', 'Lumbini'] },
    { name: 'Koshi Province', cities: ['Biratnagar', 'Dharan', 'Itahari'] },
    { name: 'Madhesh Province', cities: ['Janakpur', 'Birgunj'] },
  ],
  LK: [
    { name: 'Western Province', cities: ['Colombo', 'Dehiwala', 'Negombo', 'Gampaha', 'Kalutara'] },
    { name: 'Central Province', cities: ['Kandy', 'Nuwara Eliya', 'Matale'] },
    { name: 'Southern Province', cities: ['Galle', 'Matara', 'Hambantota'] },
    { name: 'Northern Province', cities: ['Jaffna', 'Vavuniya'] },
  ],
  SG: [
    { name: 'Central Singapore', cities: ['Singapore', 'Orchard', 'Marina Bay', 'Bugis', 'Raffles Place', 'Toa Payoh'] },
    { name: 'East Region', cities: ['Tampines', 'Bedok', 'Pasir Ris', 'Changi'] },
    { name: 'West Region', cities: ['Jurong East', 'Clementi', 'Bukit Batok'] },
    { name: 'North Region', cities: ['Woodlands', 'Yishun', 'Sembawang'] },
  ],
  BR: [
    { name: 'São Paulo', stateCode: 'SP', cities: ['São Paulo', 'Campinas', 'Santos', 'Guarulhos'] },
    { name: 'Rio de Janeiro', stateCode: 'RJ', cities: ['Rio de Janeiro', 'Niterói', 'Petrópolis'] },
    { name: 'Minas Gerais', stateCode: 'MG', cities: ['Belo Horizonte', 'Uberlândia', 'Ouro Preto'] },
    { name: 'Federal District', stateCode: 'DF', cities: ['Brasília'] },
  ],
  MY: [
    { name: 'Kuala Lumpur', cities: ['Kuala Lumpur', 'Cheras', 'Bukit Bintang'] },
    { name: 'Selangor', cities: ['Shah Alam', 'Petaling Jaya', 'Subang Jaya', 'Klang'] },
    { name: 'Penang', cities: ['George Town', 'Butterworth', 'Bayan Lepas'] },
    { name: 'Johor', cities: ['Johor Bahru', 'Batu Pahat', 'Muar'] },
  ],
  SA: [
    { name: 'Riyadh Province', cities: ['Riyadh', 'Al Kharj'] },
    { name: 'Makkah Province', cities: ['Jeddah', 'Mecca', 'Taif'] },
    { name: 'Eastern Province', cities: ['Dammam', 'Al Khobar', 'Dhahran', 'Jubail'] },
    { name: 'Madinah Province', cities: ['Medina', 'Yanbu'] },
  ],
};
