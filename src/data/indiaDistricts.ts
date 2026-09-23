export interface StateDistrictMapping {
  state: string;
  hindiName: string;
  defaultDistrict: string;
  defaultTaluka?: string;
  districts: string[];
}

export const INDIA_STATES_DISTRICTS: StateDistrictMapping[] = [
  {
    state: 'Maharashtra',
    hindiName: 'महाराष्ट्र',
    defaultDistrict: 'Pune',
    defaultTaluka: 'Haveli',
    districts: [
      'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad (Chhatrapati Sambhajinagar)',
      'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli',
      'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur', 'Latur',
      'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar',
      'Nashik', 'Osmanabad (Dharashiv)', 'Palghar', 'Parbhani', 'Pune',
      'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur',
      'Thane', 'Wardha', 'Washim', 'Yavatmal'
    ]
  },
  {
    state: 'Uttar Pradesh',
    hindiName: 'उत्तर प्रदेश',
    defaultDistrict: 'Lucknow',
    defaultTaluka: 'Lucknow',
    districts: [
      'Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya',
      'Ayodhya (Faizabad)', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia',
      'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti', 'Bhadohi',
      'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria',
      'Etah', 'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar (Noida)',
      'Ghaziabad', 'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur',
      'Hardoi', 'Hathras', 'Jalaun', 'Jaunpur', 'Jhansi', 'Kannauj',
      'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi', 'Kushinagar',
      'Lakhimpur Kheri', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba',
      'Mainpuri', 'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad',
      'Muzaffarnagar', 'Pilibhit', 'Pratapgarh', 'Prayagraj (Allahabad)', 'Raebareli',
      'Rampur', 'Saharanpur', 'Sambhal', 'Sant Kabir Nagar', 'Shahjahanpur',
      'Shamli', 'Shravasti', 'Siddharthnagar', 'Sitapur', 'Sonbhadra',
      'Sultanpur', 'Unnao', 'Varanasi'
    ]
  },
  {
    state: 'Delhi',
    hindiName: 'दिल्ली',
    defaultDistrict: 'New Delhi',
    defaultTaluka: 'New Delhi',
    districts: [
      'Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi',
      'North East Delhi', 'North West Delhi', 'Shahdara', 'South Delhi',
      'South East Delhi', 'South West Delhi', 'West Delhi'
    ]
  },
  {
    state: 'Karnataka',
    hindiName: 'कर्नाटक',
    defaultDistrict: 'Bengaluru Urban',
    defaultTaluka: 'Bengaluru North',
    districts: [
      'Bagalkote', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
      'Bidar', 'Chamarajanagar', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga',
      'Dakshina Kannada (Mangaluru)', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan',
      'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru',
      'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada',
      'Vijayanagara', 'Vijayapura', 'Yadgir'
    ]
  },
  {
    state: 'Gujarat',
    hindiName: 'गुजरात',
    defaultDistrict: 'Ahmedabad',
    defaultTaluka: 'Ahmedabad City',
    districts: [
      'Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch',
      'Bhavnagar', 'Botad', 'Chhota Udaipur', 'Dahod', 'Dang', 'Devbhumi Dwarka',
      'Gandhinagar', 'Gir Somnath', 'Jamnagar', 'Junagadh', 'Kheda', 'Kutch',
      'Mahisagar', 'Mehsana', 'Morbi', 'Narmada', 'Navsari', 'Panchmahal',
      'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha', 'Surat', 'Surendranagar',
      'Tapi', 'Vadodara', 'Valsad'
    ]
  },
  {
    state: 'Rajasthan',
    hindiName: 'राजस्थान',
    defaultDistrict: 'Jaipur',
    defaultTaluka: 'Jaipur',
    districts: [
      'Ajmer', 'Alwar', 'Banswara', 'Baran', 'Barmer', 'Bharatpur',
      'Bhilwara', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa',
      'Dholpur', 'Dungarpur', 'Hanumangarh', 'Jaipur', 'Jaisalmer',
      'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Karauli', 'Kota',
      'Nagaur', 'Pali', 'Pratapgarh', 'Rajsamand', 'Sawai Madhopur',
      'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur'
    ]
  },
  {
    state: 'Bihar',
    hindiName: 'बिहार',
    defaultDistrict: 'Patna',
    defaultTaluka: 'Patna Sadar',
    districts: [
      'Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur',
      'Bhojpur (Arrah)', 'Buxar', 'Darbhanga', 'East Champaran (Motihari)',
      'Gaya', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur (Bhabua)', 'Katihar',
      'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani',
      'Munger', 'Muzaffarpur', 'Nalanda (Bihar Sharif)', 'Nawada', 'Patna',
      'Purnia', 'Rohtas (Sasaram)', 'Saharsa', 'Samastipur', 'Saran (Chhapra)',
      'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul', 'Vaishali (Hajipur)',
      'West Champaran (Bettiah)'
    ]
  },
  {
    state: 'Madhya Pradesh',
    hindiName: 'मध्य प्रदेश',
    defaultDistrict: 'Bhopal',
    defaultTaluka: 'Huzur',
    districts: [
      'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani',
      'Betul', 'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara',
      'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior',
      'Harda', 'Hoshangabad (Narmadapuram)', 'Indore', 'Jabalpur', 'Jhabua',
      'Katni', 'Khandwa', 'Khargone', 'Mandla', 'Mandsaur', 'Morena',
      'Narsinghpur', 'Neemuch', 'Niwari', 'Panna', 'Raisen', 'Rajgarh',
      'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol',
      'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh',
      'Ujjain', 'Umaria', 'Vidisha'
    ]
  },
  {
    state: 'West Bengal',
    hindiName: 'पश्चिम बंगाल',
    defaultDistrict: 'Kolkata',
    defaultTaluka: 'Kolkata',
    districts: [
      'Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur',
      'Darjeeling', 'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram',
      'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia',
      'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur',
      'Purba Bardhaman', 'Purba Medinipur', 'Purulia', 'South 24 Parganas',
      'Uttar Dinajpur'
    ]
  },
  {
    state: 'Tamil Nadu',
    hindiName: 'तमिलनाडु',
    defaultDistrict: 'Chennai',
    defaultTaluka: 'Egmore',
    districts: [
      'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore',
      'Dharmapuri', 'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram',
      'Kanyakumari', 'Karur', 'Krishnagiri', 'Madurai', 'Mayiladuthurai',
      'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai',
      'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi',
      'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli',
      'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur',
      'Vellore', 'Viluppuram', 'Virudhunagar'
    ]
  },
  {
    state: 'Telangana',
    hindiName: 'तेलंगाना',
    defaultDistrict: 'Hyderabad',
    defaultTaluka: 'Secunderabad',
    districts: [
      'Adilabad', 'Bhadradri Kothagudem', 'Hanamkonda', 'Hyderabad',
      'Jagtial', 'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal',
      'Kamareddy', 'Karimnagar', 'Khammam', 'Kumuram Bheem Asifabad',
      'Mahabubabad', 'Mahbubnagar', 'Mancherial', 'Medak', 'Medchal-Malkajgiri',
      'Mulugu', 'Nagarkurnool', 'Nalgonda', 'Narayanpet', 'Nirmal',
      'Nizamabad', 'Peddapalli', 'Rajanna Sircilla', 'Ranga Reddy',
      'Sangareddy', 'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy',
      'Warangal', 'Yadadri Bhuvanagiri'
    ]
  },
  {
    state: 'Kerala',
    hindiName: 'केरल',
    defaultDistrict: 'Ernakulam (Kochi)',
    defaultTaluka: 'Kochi',
    districts: [
      'Alappuzha', 'Ernakulam (Kochi)', 'Idukki', 'Kannur', 'Kasaragod',
      'Kollam', 'Kottayam', 'Kozhikode', 'Malappuram', 'Palakkad',
      'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur', 'Wayanad'
    ]
  },
  {
    state: 'Andhra Pradesh',
    hindiName: 'आंध्र प्रदेश',
    defaultDistrict: 'Visakhapatnam',
    defaultTaluka: 'Visakhapatnam Urban',
    districts: [
      'Alluri Sitharama Raju', 'Anakapalli', 'Ananthapuramu', 'Annamayya',
      'Bapatla', 'Chittoor', 'Dr. B.R. Ambedkar Konaseema', 'East Godavari',
      'Eluru', 'Guntur', 'Kakinada', 'Krishna (Machilipatnam)', 'Kurnool',
      'Nandyal', 'NTR (Vijayawada)', 'Palnadu', 'Parvathipuram Manyam',
      'Prakasam (Ongole)', 'SPSR Nellore', 'Sri Sathya Sai', 'Srikakulam',
      'Tirupati', 'Visakhapatnam', 'Vizianagaram', 'West Godavari', 'YSR Kadapa'
    ]
  },
  {
    state: 'Punjab',
    hindiName: 'पंजाब',
    defaultDistrict: 'Ludhiana',
    defaultTaluka: 'Ludhiana East',
    districts: [
      'Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib',
      'Fazilka', 'Firozpur', 'Gurdaspur', 'Hoshiarpur', 'Jalandhar',
      'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa', 'Moga',
      'Mohali (SAS Nagar)', 'Muktsar', 'Pathankot', 'Patiala', 'Rupnagar',
      'Sangrur', 'SBS Nagar (Nawanshahr)', 'Tarn Taran'
    ]
  },
  {
    state: 'Haryana',
    hindiName: 'हरियाणा',
    defaultDistrict: 'Gurugram',
    defaultTaluka: 'Gurugram',
    districts: [
      'Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad',
      'Gurugram', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal', 'Karnal',
      'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal', 'Panchkula',
      'Panipat', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar'
    ]
  },
  {
    state: 'Odisha',
    hindiName: 'ओडिशा',
    defaultDistrict: 'Khordha (Bhubaneswar)',
    defaultTaluka: 'Bhubaneswar',
    districts: [
      'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh',
      'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur',
      'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara',
      'Kendujhar', 'Khordha (Bhubaneswar)', 'Koraput', 'Malkangiri',
      'Mayurbhanj', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri',
      'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh'
    ]
  },
  {
    state: 'Jharkhand',
    hindiName: 'झारखंड',
    defaultDistrict: 'Ranchi',
    defaultTaluka: 'Ranchi',
    districts: [
      'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum (Jamshedpur)',
      'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara',
      'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Palamu',
      'Ramgarh', 'Ranchi', 'Sahibganj', 'Seraikela Kharsawan', 'Simdega',
      'West Singhbhum'
    ]
  },
  {
    state: 'Chhattisgarh',
    hindiName: 'छत्तीसगढ़',
    defaultDistrict: 'Raipur',
    defaultTaluka: 'Raipur',
    districts: [
      'Balod', 'Baloda Bazar', 'Balrampur', 'Bastar (Jagdalpur)', 'Bemetara',
      'Bijapur', 'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariaband',
      'Gaurela-Pendra-Marwahi', 'Janjgir-Champa', 'Jashpur', 'Kabirdham (Kawardha)',
      'Kanker', 'Khairagarh', 'Kondagaon', 'Korba', 'Koriya', 'Mahasamund',
      'Manendragarh', 'Mohla-Manpur', 'Mungeli', 'Narayanpur', 'Raigarh',
      'Raipur', 'Rajnandgaon', 'Sakti', 'Sarangarh-Bilaigarh', 'Sukma',
      'Surajpur', 'Surguja (Ambikapur)'
    ]
  },
  {
    state: 'Uttarakhand',
    hindiName: 'उत्तराखंड',
    defaultDistrict: 'Dehradun',
    defaultTaluka: 'Dehradun',
    districts: [
      'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar',
      'Nainital (Haldwani)', 'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag',
      'Tehri Garhwal', 'Udham Singh Nagar (Rudrapur)', 'Uttarkashi'
    ]
  },
  {
    state: 'Himachal Pradesh',
    hindiName: 'हिमाचल प्रदेश',
    defaultDistrict: 'Shimla',
    defaultTaluka: 'Shimla Urban',
    districts: [
      'Bilaspur', 'Chamba', 'Hamirpur', 'Kangra (Dharamshala)', 'Kinnaur',
      'Kullu', 'Lahaul and Spiti', 'Mandi', 'Shimla', 'Sirmaur',
      'Solan', 'Una'
    ]
  },
  {
    state: 'Assam',
    hindiName: 'असम',
    defaultDistrict: 'Kamrup Metropolitan (Guwahati)',
    defaultTaluka: 'Guwahati',
    districts: [
      'Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar (Silchar)',
      'Charaideo', 'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh',
      'Dima Hasao', 'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai', 'Jorhat',
      'Kamrup', 'Kamrup Metropolitan (Guwahati)', 'Karbi Anglong', 'Karimganj',
      'Kokrajhar', 'Lakhimpur', 'Majuli', 'Morigaon', 'Nagaon', 'Nalbari',
      'Sivasagar', 'Sonitpur (Tezpur)', 'South Salmara-Mankachar', 'Tinsukia',
      'Udalguri', 'West Karbi Anglong'
    ]
  },
  {
    state: 'Goa',
    hindiName: 'गोवा',
    defaultDistrict: 'North Goa',
    defaultTaluka: 'Tiswadi (Panaji)',
    districts: ['North Goa', 'South Goa']
  },
  {
    state: 'Chandigarh',
    hindiName: 'चंडीगढ़',
    defaultDistrict: 'Chandigarh',
    defaultTaluka: 'Chandigarh',
    districts: ['Chandigarh']
  },
  {
    state: 'Jammu and Kashmir',
    hindiName: 'जम्मू और कश्मीर',
    defaultDistrict: 'Srinagar',
    defaultTaluka: 'Srinagar',
    districts: [
      'Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal',
      'Jammu', 'Kathua', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch',
      'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian',
      'Srinagar', 'Udhampur'
    ]
  },
  {
    state: 'Ladakh',
    hindiName: 'लद्दाख',
    defaultDistrict: 'Leh',
    defaultTaluka: 'Leh',
    districts: ['Kargil', 'Leh']
  },
  {
    state: 'Tripura',
    hindiName: 'त्रिपुरा',
    defaultDistrict: 'West Tripura (Agartala)',
    defaultTaluka: 'Agartala',
    districts: [
      'Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala',
      'South Tripura', 'Unakoti', 'West Tripura (Agartala)'
    ]
  },
  {
    state: 'Meghalaya',
    hindiName: 'मेघालय',
    defaultDistrict: 'East Khasi Hills (Shillong)',
    defaultTaluka: 'Mylliem (Shillong)',
    districts: [
      'East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills (Shillong)',
      'Eastern West Khasi Hills', 'North Garo Hills', 'Ri-Bhoi',
      'South Garo Hills', 'South West Garo Hills', 'South West Khasi Hills',
      'West Garo Hills', 'West Jaintia Hills', 'West Khasi Hills'
    ]
  },
  {
    state: 'Manipur',
    hindiName: 'मणिपुर',
    defaultDistrict: 'Imphal West',
    defaultTaluka: 'Lamphelpat',
    districts: [
      'Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West',
      'Jiribam', 'Kakching', 'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl',
      'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul'
    ]
  },
  {
    state: 'Nagaland',
    hindiName: 'नागालैंड',
    defaultDistrict: 'Kohima',
    defaultTaluka: 'Kohima',
    districts: [
      'Chumoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng',
      'Mokokchung', 'Mon', 'Niuland', 'Noklak', 'Peren', 'Phek',
      'Shamator', 'Tseminyu', 'Tuensang', 'Wokha', 'Zunheboto'
    ]
  },
  {
    state: 'Mizoram',
    hindiName: 'मिज़ोरम',
    defaultDistrict: 'Aizawl',
    defaultTaluka: 'Aizawl',
    districts: [
      'Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib',
      'Lawngtlai', 'Lunglei', 'Mamit', 'Saitual', 'Serchhip', 'Siaha'
    ]
  },
  {
    state: 'Arunachal Pradesh',
    hindiName: 'अरुणाचल प्रदेश',
    defaultDistrict: 'Papum Pare (Itanagar)',
    defaultTaluka: 'Itanagar',
    districts: [
      'Anjaw', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang',
      'Itanagar Capital Complex', 'Kamle', 'Kra Daadi', 'Kurung Kumey',
      'Lepa Rada', 'Lohit', 'Longding', 'Lower Dibang Valley', 'Lower Siang',
      'Lower Subansiri', 'Namsai', 'Pakke Kessang', 'Papum Pare (Itanagar)',
      'Shi Yomi', 'Siang', 'Tawang', 'Tirap', 'Upper Siang', 'Upper Subansiri',
      'West Kameng', 'West Siang'
    ]
  },
  {
    state: 'Sikkim',
    hindiName: 'सिक्किम',
    defaultDistrict: 'Gangtok',
    defaultTaluka: 'Gangtok',
    districts: ['Gangtok', 'Geyzing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng']
  },
  {
    state: 'Puducherry',
    hindiName: 'पुडुचेरी',
    defaultDistrict: 'Puducherry',
    defaultTaluka: 'Puducherry',
    districts: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam']
  },
  {
    state: 'Andaman and Nicobar Islands',
    hindiName: 'अंडमान और निकोबार द्वीप समूह',
    defaultDistrict: 'South Andaman (Port Blair)',
    defaultTaluka: 'Port Blair',
    districts: ['Nicobar', 'North and Middle Andaman', 'South Andaman (Port Blair)']
  },
  {
    state: 'Dadra and Nagar Haveli and Daman and Diu',
    hindiName: 'दादरा एवं नगर हवेली और दमन एवं दीव',
    defaultDistrict: 'Daman',
    defaultTaluka: 'Daman',
    districts: ['Dadra and Nagar Haveli', 'Daman', 'Diu']
  },
  {
    state: 'Lakshadweep',
    hindiName: 'लक्षद्वीप',
    defaultDistrict: 'Lakshadweep',
    defaultTaluka: 'Kavaratti',
    districts: ['Lakshadweep']
  }
];
