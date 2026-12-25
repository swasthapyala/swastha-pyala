export const site = {
  name: 'Swastha Pyala',
  fullName: 'Swastha Pyala Wellness Cafe & Restaurant',
  tagline: 'Health • Vitality • Prosperity',
  phone: '+91 8823882888',
  phoneHref: 'tel:+918823882888',
  altPhone: '+91 7987011696',
  altPhoneHref: 'tel:+917987011696',
  whatsapp: '918823882888',
  website: 'www.swasthapyala.in',
  websiteHref: 'https://www.swasthapyala.in',
  parentName: 'Digi Aves Group of Services',
  parentWebsite: 'www.digiaves.in',
  parentWebsiteHref: 'https://digiaves.in',
  social: '@swasthapyala',
  socialHref: 'https://www.instagram.com/swasthapyala',
  facebook: 'Swastha Pyala',
  facebookHref: 'https://www.facebook.com/YOUR_SWASTHA_PYALA_PAGE',
  payments: 'UPI & PhonePe accepted',
  address:
    'Shop No. 9 & 10, Rudraksh Verma Complex, Rau – Mandleshwar Road (Near Parsi Ki Tekri), Gawali Palasiya, Mhow, Indore (M.P.)',
  mapsHref:
    'https://maps.google.com/?q=Rudraksh+Verma+Complex+Rau+Mandleshwar+Road+Gawali+Palasiya+Mhow+Indore',
  hours: [
    { days: 'Monday – Friday', time: '9:00\u00A0AM – 9:00\u00A0PM' },
    { days: 'Saturday & Sunday', time: '9:00\u00A0AM – 10:00\u00A0PM' },
  ],
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#reserve', label: 'Reserve' },
  { href: '#visit', label: 'Visit' },
]

export type MenuItem = {
  name: string
  description: string
  price: string
  note?: string
}

export type MenuCategory = {
  id: string
  label: string
  badge: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: 'kadha',
    label: 'Aarogya Kadha',
    badge: 'Immunity decoctions',
    items: [
      { name: 'Swastha Raksha Kadha', price: '₹59', description: 'Boosts overall immunity and provides quick relief from seasonal colds, cough, and congestion.' },
      { name: 'Digestive Herbal Tea', price: '₹49', description: 'Clears throat irritation, calms acidity, and promotes smooth digestive metabolic function.' },
      { name: 'Immunity Booster Kadha', price: '₹59', description: 'Naturally strengthens bodily resistance, vitality, and guards against seasonal viral fatigue.' },
      { name: 'Fever & Fatigue Reliever Kadha', price: '₹79', description: 'Helps regulate body temperature and swiftly eliminates muscular aches, stress, and bodily fatigue.' },
      { name: 'Chamomile & Brahmi Infusion', price: '₹59', description: 'Calms mental stress, relaxes the central nervous system, and supports restful deep sleep.' },
    ],
  },
  {
    id: 'beverages',
    label: 'Healthy Beverages',
    badge: 'Natural vitality',
    items: [
      { name: 'Honey Mint Lemonade', price: '₹39', description: 'Rebalances essential electrolytes, cools the gut, and delivers instant rejuvenating hydration.' },
      { name: 'Sattu Energy Cool Drink', price: '₹39', description: 'Plant-protein rich natural energy booster; cools the intestines and protects against heatstroke.' },
      { name: 'Refreshing Sabja Seeds Lemonade', price: '₹49', description: 'Pacifies inner stomach heat, high in soluble fiber, and delivers rapid relief from acidity.' },
      { name: 'Fresh Citrus Juice (Sweet Lime / Orange)', price: '₹49 / ₹119', description: '100% pure fruit extraction without added sugar or ice; loaded with natural Vitamin C.' },
      { name: 'Almond Milk / Golden Turmeric Latte', price: '₹79', description: 'Potent anti-inflammatory properties; strengthens bone density and enhances natural immunity.' },
    ],
  },
  {
    id: 'juices',
    label: 'Fresh Fruit Juices',
    badge: '100% cold-pressed pure',
    items: [
      { name: 'Fresh Sugarcane Juice', price: '₹29', description: 'Instant natural glucose energy, detoxifies liver function, and restores essential hydration.' },
      { name: 'Fresh Mousambi Juice', price: '₹69', description: 'Rich in Vitamin C, aids digestion, neutralizes stomach acidity, and keeps the body hydrated.' },
      { name: 'Papaya Juice / Wellness Shake', price: '₹69', description: 'High in digestive papain enzymes, smooths gut digestion, and enhances natural skin glow.' },
      { name: 'Muskmelon Cooler Juice', price: '₹79', description: 'Replenishes cellular hydration, soothes the stomach, and assists in blood pressure control.' },
      { name: 'Fresh Watermelon Juice', price: '₹99', description: 'Rich in lycopene and antioxidants; deeply hydrates the body and reduces inner body heat.' },
      { name: 'Pure Pineapple Juice', price: '₹109', description: 'Rich in bromelain enzyme; highly effective in reducing tissue inflammation and bloating.' },
      { name: 'Mixed Fruit Power Juice', price: '₹119', description: 'Synergy of apples, pomegranates, and citrus; boosts stamina and daily micronutrients.' },
      { name: '100% Pure Pomegranate Juice', price: '₹159', description: 'Boosts hemoglobin levels, improves healthy arterial circulation, and supports heart health.' },
    ],
  },
  {
    id: 'bowls',
    label: 'Bowls & Khichdi',
    badge: 'Wholesome sattvic meals',
    items: [
      { name: 'Sukoon Ki Khichdi (Classic Moong Dal)', price: '₹119', description: 'Exceptionally light on digestion, pacifies inner pitta dosha, and restores healthy gut flora.' },
      { name: 'Premium Dry Fruit & Veggie Khichdi', price: '₹169', description: 'Loaded with essential micronutrients, roasted cashews, and healthy dietary fats.' },
      { name: 'Steamed Veggie & Sprout Salad Bowl', price: '₹119', description: 'High vegetable protein and soluble dietary fiber; supports weight management and gut health.' },
      { name: 'Millet Dalia / Bajra-Jowar Khichdi', price: '₹139', description: 'Sustained, slow-release energy; rich in natural iron and heart-healthy complex carbohydrates.' },
      { name: 'Palak Lasooni Moong Dal Khichdi', price: '₹119', description: 'Abundant in natural dietary iron and chlorophyll; assists in detoxification and smooth metabolism.' },
      { name: 'Panchmel Multigrain Veggie Khichdi', price: '₹139', description: 'Synergistic 5-lentil plant protein blend; rebuilds muscle tissue and delivers steady natural vitality.' },
      { name: 'Sabudana Farihali Khichdi', price: '₹100', description: 'Provides instant energy, easy to digest, soothes the gut lining; ideal for fasting and recovery.' },
      { name: 'Healthy Sprout & Falahari Fasting Bowl', price: '₹49', description: '100% gluten-free, safe for sacred fasting, and provides immediate revitalizing stamina.' },
    ],
  },
  {
    id: 'chillas',
    label: 'Protein Chillas',
    badge: 'Pure cow ghee • No maida',
    items: [
      { name: 'Premium Besan Veggie Chilla', price: '₹69', description: 'Low glycemic index breakfast; helps regulate blood sugar spikes and sustains calorie burn.' },
      { name: 'Spinach & Sweet Corn Rawa Chilla', price: '₹99', description: 'Rich in natural folic acid and dietary fiber; wholesome nutrient-dense meal for all age groups.' },
      { name: 'Crispy Rice & Peanut Chilla', price: '₹89', description: 'Golden crispy and 100% gluten-free; balanced combination of plant proteins and healthy fats.' },
      { name: 'Multigrain Sattvic Power Chilla', price: '₹119', description: 'Formulated with Ragi, Jowar, Bajra & Sattu; rich in minerals for diabetic & fitness wellness.' },
      { name: 'Oats & Veggie Crunch Chilla', price: '₹99', description: 'Supports cholesterol management; packed with prebiotic beta-glucans and soluble fiber.' },
      { name: 'Desi Ghee Veggie Stuffed Aalu Paratha', price: '₹49 / ₹79', note: 'Regular / Premium', description: 'Cooked in cow ghee; served with probiotic curd and fresh green chili chutney.' },
    ],
  },
  {
    id: 'chai',
    label: 'Chai & Coffee',
    badge: 'Jaggery & sulphur-free',
    items: [
      { name: 'Desi Jaggery Masala Chai', price: '₹25 / ₹35', note: 'Half / Full', description: 'Free from refined sugar; aids digestive fire and supports natural hemoglobin levels.' },
      { name: 'Regular Fresh Ginger Chai', price: '₹15 / ₹25', note: 'Half / Full', description: 'Clears throat congestion, dispels morning sluggishness, and awakens natural alertness.' },
      { name: 'Artisan Coffee', price: '₹50 / ₹70', note: 'Sugar / Gur (jaggery)', description: 'Rich in polyphenols and antioxidants; sharpens cognitive focus with clean sustained energy.' },
      { name: 'Black Coffee / Jaggery Lemon Tea', price: '₹35 / ₹30', description: 'Stimulates metabolic burn, assists lymphatic detox, and supports fat reduction regimens.' },
      { name: 'Desi Cardamom Claypot (Kulhad) Chai', price: '₹35', description: 'Earthy aromatic clay brew; calms emotional stress, relaxes the mind, and smooths digestion.' },
      { name: 'Sattvic Tulsi & Honey Green Tea', price: '₹39', description: 'Cellular antioxidant defense, boosts immunological stamina, and aids gentle body toning.' },
    ],
  },
  {
    id: 'snacks',
    label: 'Roasted Snacks',
    badge: 'Non-fried • Ghee roasted',
    items: [
      { name: 'Veggie Loaded Masala Maggi', price: '₹79', description: 'Delicious quick comfort bowl balanced with farm-fresh garden vegetables and spices.' },
      { name: 'Besan Pakoda (Aalu & Pyaaj)', price: '₹100', note: '12 pcs', description: 'High plant-protein from nutritious gram flour; comforting traditional preparation.' },
      { name: 'Besan Mix Veggie Pakoda', price: '₹150', note: '12 pcs', description: 'Packed with nutrient-rich garden vegetables and wholesome spiced chickpea flour.' },
      { name: 'Moong Daal Mangode', price: '₹170', note: '12 pcs', description: 'Rich in light moong protein and antioxidants; easy to digest and boosts daily energy.' },
      { name: 'Roasted Peanut & Black Chana Chaat', price: '₹79', description: '100% oil-free, non-fried snack; high in plant proteins and healthy unsaturated dietary fats.' },
      { name: 'Pure Cow Ghee Roasted Makhana', price: '₹119', description: 'Low calorie, dense in bioavailable calcium; fortifies joint cartilage and heart health.' },
      { name: 'Ghee Roasted California Almonds', price: '₹169', description: 'Rich in Vitamin E and Omega-3 fatty acids; strengthens neural memory pathways and vitality.' },
      { name: 'Salted Roasted California Pista', price: '₹249', description: 'Abundant in lutein for optimal eyesight; assists in maintaining balanced blood lipids.' },
    ],
  },
]

export const signatureDishes = [
  { name: 'Swastha Raksha Kadha', price: '₹59', description: 'Our house immunity decoction of tulsi, ginger and warming spices.', image: '/images/kadha.png' },
  { name: 'Steamed Veggie & Sprout Bowl', price: '₹119', description: 'High-protein sprouts and steamed vegetables for a light, filling meal.', image: '/images/buddha-bowl.png' },
  { name: 'Premium Besan Veggie Chilla', price: '₹69', description: 'Low-GI gram flour chilla cooked in pure cow ghee, never maida.', image: '/images/besan-chilla.png' },
  { name: 'Golden Turmeric Latte', price: '₹79', description: 'Anti-inflammatory haldi comfort, served warm in a clay cup.', image: '/images/haldi-latte.png' },
]
