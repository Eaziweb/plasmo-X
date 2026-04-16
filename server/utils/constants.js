// Nigeria States and Locations
export const NIGERIAN_STATES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Federal Capital Territory',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

// Malaria facts for daily tips
export const MALARIA_FACTS = [
  'Malaria is transmitted through mosquito bites, typically from dusk to dawn.',
  'Taking your medication on time significantly improves recovery chances.',
  'Using mosquito nets while sleeping is an effective prevention method.',
  'Malaria symptoms usually appear 10-15 days after infection.',
  'Fever, chills, and body aches are common malaria symptoms.',
  'Early diagnosis and treatment prevent severe complications.',
  'Artemisinin-based drugs are highly effective against malaria.',
  'Pregnant women and children are at higher risk of severe malaria.',
  'Insecticide-treated bed nets reduce malaria transmission by 50%.',
  'Staying hydrated helps your body fight malaria infection.',
];

// User roles
export const USER_ROLES = ['user', 'pharmacist', 'chemist', 'agent', 'admin'];

// Dosage status
export const DOSAGE_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  VERIFY: 'verify',
};

// Medication types
export const MEDICATION_TYPES = ['Tablet', 'Syrup', 'Injection', 'Capsule', 'Powder'];

export const getRandomMalariaFact = () => {
  return MALARIA_FACTS[Math.floor(Math.random() * MALARIA_FACTS.length)];
};

export const getAllMalariaFacts = () => {
  return MALARIA_FACTS;
};

export const isValidNigerianState = (state) => {
  return NIGERIAN_STATES.includes(state);
};
