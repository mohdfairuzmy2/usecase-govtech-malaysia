const USE_CASES_EN = [
  {
    id: 'myanak',
    badge: 'Use Case 1',
    tagline: 'Integrated Digital Experience for Early Child Birth Matters',
    summary: 'A digital platform that helps parents manage birth-related matters — access, applications, status checks and notifications — without replacing official agency mandates.',
    description: 'MyAnak serves as a digital facilitator for parents managing early child birth matters. The platform provides integrated access, application convenience, status tracking and proactive notifications across relevant agencies.',
    strategicValue: [
      { title: 'Citizens', desc: 'Less repeated data entry and easier transactions' },
      { title: 'Government', desc: 'Process and status coordination across agencies' },
      { title: 'Agencies', desc: 'Reference to official and authoritative sources' },
      { title: 'Services', desc: 'Timely information display and notifications' }
    ],
    serviceFlow: [
      { step: 'Birth Verification', agency: 'MOH', desc: 'Birth verification through the health system' },
      { step: 'Digital Access & Identity', agency: 'MyDigital ID', desc: 'Identity verification and secure access' },
      { step: 'Birth Registration', agency: 'NRD', desc: 'Birth registration application and processing' },
      { step: 'Household Profile', agency: 'PADU / LHDN', desc: 'Household profile and tax updates' },
      { step: 'Immunisation Info', agency: 'MOH', desc: 'Child immunisation records and schedule' },
      { step: 'Child Planning', agency: 'PTPTN / TH', desc: 'Education planning and savings guidance' }
    ],
    principles: [
      'Citizen-centric',
      'Once-only principle',
      'Respecting agency mandates',
      'Controlled data sharing',
      'Phased implementation'
    ],
    mobileFeatures: [
      { icon: '📋', label: 'Birth Registration' },
      { icon: '🆔', label: 'MyKid Status' },
      { icon: '🤝', label: 'Assistance' },
      { icon: '💉', label: 'Immunisation' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Ministry of Digital / GovTech Malaysia' },
      { icon: '🪪', name: 'NRD (JPN)' },
      { icon: '❤️', name: 'MOH (KKM)' },
      { icon: '📱', name: 'Government Digital Platform / MyGOV Malaysia' },
      { icon: '🔐', name: 'MyDigital ID' },
      { icon: '👥', name: 'PADU (Ministry of Economy)' }
    ],
    supportAgencies: [
      { icon: '📄', name: 'LHDN' },
      { icon: '👨‍👩‍👧', name: 'JKM / State Agencies' },
      { icon: '🎓', name: 'PTPTN' },
      { icon: '🕌', name: 'TH (Tabung Haji)' },
      { icon: '🏦', name: 'EPF (KWSP)' }
    ],
    mainPrinciple: 'MyAnak simplifies birth-related processes. Official decisions, valid records and operational mandates remain with the respective authoritative agencies.'
  },
  {
    id: 'mymobility',
    badge: 'Use Case 2',
    tagline: 'Citizen-Centric Public Mobility Integration Platform',
    summary: 'A digital platform that helps citizens plan journeys, check routes, monitor status and receive alerts — integrating existing data without replacing operator roles.',
    description: 'MyMobility is a public mobility integration platform that helps citizens plan journeys with greater confidence. It unifies route, schedule, status and fare data from multiple public transport operators.',
    strategicValue: [
      { title: 'Citizens', desc: 'Less waiting and confusion during travel' },
      { title: 'Government', desc: 'Coordination of mobility information and data' },
      { title: 'Agencies', desc: 'Reference to official operator sources' },
      { title: 'Services', desc: 'Status, fares and notifications in one platform' }
    ],
    serviceFlow: [
      { step: 'Journey Search', agency: 'User', desc: 'Destination and origin search' },
      { step: 'Route & Schedule Data', agency: 'Operator', desc: 'Open data from transport operators' },
      { step: 'Multimodal Routes', agency: 'Platform', desc: 'Bus, rail and LRT route options' },
      { step: 'Status & Alerts', agency: 'Operator', desc: 'Official status and disruption alerts' },
      { step: 'Fares & Payment', agency: 'e-Wallet / QR', desc: 'Fare estimates and digital payment' },
      { step: 'Aggregate Analytics', agency: 'GovTech / Agencies', desc: 'Analytics data for planning' }
    ],
    principles: [
      'Citizen-centric',
      'Data-driven',
      'Respecting operator roles',
      'Controlled data sharing',
      'Phased implementation'
    ],
    mobileFeatures: [
      { icon: '🗺️', label: 'Plan Journey' },
      { icon: '🚌', label: 'Real-Time Bus Map' },
      { icon: '🚃', label: 'Rail Status' },
      { icon: '⚠️', label: 'Disruption Alerts' },
      { icon: '💰', label: 'Fare Calculator' },
      { icon: '📲', label: 'Digital Payment' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Ministry of Digital / GovTech Malaysia' },
      { icon: '🚗', name: 'MOT' },
      { icon: '❤️', name: 'APAD' },
      { icon: '☁️', name: 'Government Data Platform' },
      { icon: '🚇', name: 'Prasarana / Rapid KL' },
      { icon: '🚂', name: 'KTMB' },
      { icon: '🚄', name: 'ERL' }
    ],
    supportAgencies: [
      { icon: '👥', name: 'PADU' },
      { icon: '📱', name: 'PayNet / DuitNow QR' },
      { icon: '💳', name: 'Banks / Commercial e-Wallets' },
      { icon: '🏦', name: 'Government Payment / Digital Wallet Platform' }
    ],
    mainPrinciple: 'MyMobility unifies public mobility information. Official operations and mandates remain with the respective authorities and operators.'
  },
  {
    id: 'mynotifikasi',
    badge: 'Use Case 3',
    tagline: 'Accurate Information, Proactive Notifications, Easier for Citizens',
    summary: 'An integrated government notification system delivering proactive, timely information across multiple channels — reducing communication silos between agencies.',
    description: 'MyNotifikasi provides an integrated government notification platform to deliver proactive, timely and personalised information to citizens through multiple digital channels.',
    strategicValue: [
      { title: 'Citizens', desc: 'Timely and easily accessible information' },
      { title: 'Government', desc: 'Communication coordination and analytics' },
      { title: 'Agencies', desc: 'Cross-agency integration' },
      { title: 'Services', desc: 'Multi-channel delivery and seamless experience' }
    ],
    serviceFlow: [
      { step: 'Data Sources', agency: 'Agencies', desc: 'Data from Immigration, MOH, LHDN, etc.' },
      { step: 'Identity Verification', agency: 'MyDigital ID', desc: 'User identity verification' },
      { step: 'Profile & Targeting', agency: 'PADU', desc: 'User profiling and targeting' },
      { step: 'Triggers & Scheduling', agency: 'Platform', desc: 'Appointments, alerts and automated triggers' },
      { step: 'Delivery', agency: 'Multi-channel', desc: 'App, SMS, Email, WhatsApp' },
      { step: 'Action & Monitoring', agency: 'Analytics', desc: 'User response and analytics' }
    ],
    principles: [
      'Citizen-centric',
      'Proactive and personalised',
      'Secure and trusted',
      'Data-driven',
      'Phased implementation'
    ],
    mobileFeatures: [
      { icon: '🔴', label: 'Important' },
      { icon: '📅', label: 'Appointments & Queues' },
      { icon: '🤖', label: 'Smart Assistant' },
      { icon: '📢', label: 'Programme Info' },
      { icon: '🎁', label: 'Promotions & Info' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Ministry of Digital / GovTech Malaysia' },
      { icon: '📱', name: 'MyGov / MyDigital ID' },
      { icon: '👥', name: 'PADU' },
      { icon: '🌐', name: 'Immigration Malaysia' },
      { icon: '❤️', name: 'MOH (KKM)' }
    ],
    supportAgencies: [
      { icon: '📄', name: 'LHDNM' },
      { icon: '🛡️', name: 'PERKESO' },
      { icon: '📖', name: 'JAPEN' },
      { icon: '🏙️', name: 'PBT / GLC' },
      { icon: '💳', name: 'Government e-Payment System' }
    ],
    mainPrinciple: 'MyNotifikasi simplifies information delivery. Official data and agency mandates remain with the respective authoritative sources.'
  },
  {
    id: 'mycommunity',
    badge: 'Use Case 4',
    tagline: 'NGO, Community and CSR Collaboration Platform',
    summary: 'An integrated digital ecosystem connecting citizens, NGOs, the corporate sector and government — for aid, volunteering, programmes and social impact reporting.',
    description: 'MyCommunity is a digital collaboration platform connecting NGOs, communities, the corporate sector and government in one ecosystem for aid, volunteering, programmes and social impact reporting.',
    strategicValue: [
      { title: 'Citizens', desc: 'Faster access to aid and programmes' },
      { title: 'Government', desc: 'Mapping community needs and aid gaps' },
      { title: 'NGO / CSR', desc: 'Collaboration and impact reporting' },
      { title: 'Services', desc: 'Seamless digital experience for search and notifications' }
    ],
    serviceFlow: [
      { step: 'Organisation Verification', agency: 'ROS / JKM', desc: 'NGO and community organisation verification' },
      { step: 'Identity & Eligibility', agency: 'MyGov / PADU', desc: 'Identity and eligibility verification' },
      { step: 'Aid Applications', agency: 'Citizens / NGOs', desc: 'Aid and programme applications' },
      { step: 'Volunteer Matching', agency: 'NGO / GLC', desc: 'Volunteer and CSR matching' },
      { step: 'Local Announcements', agency: 'MyNotifikasi', desc: 'Community notifications and announcements' },
      { step: 'Social Impact Reporting', agency: 'ICU JPM', desc: 'Impact reporting and open data' }
    ],
    principles: [
      'Citizen-centric',
      'Whole-of-society',
      'Trusted and transparent',
      'Controlled data sharing',
      'Phased implementation'
    ],
    mobileFeatures: [
      { icon: '📝', label: 'Aid Application' },
      { icon: '🙋', label: 'Volunteer' },
      { icon: '🔍', label: 'Find NGO & Programmes' },
      { icon: '📚', label: 'Classes & Training' },
      { icon: '📣', label: 'Community Info' },
      { icon: '💝', label: 'Donations & CSR' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Ministry of Digital / GovTech Malaysia' },
      { icon: '📱', name: 'MyGov / MyDigital ID' },
      { icon: '👥', name: 'PADU' },
      { icon: '📋', name: 'ROS' },
      { icon: '🤲', name: 'JKM' },
      { icon: '🔔', name: 'MyNotifikasi' }
    ],
    supportAgencies: [
      { icon: '❤️', name: 'NGO / Community' },
      { icon: '🏢', name: 'GLC / Corporate Sector' },
      { icon: '🔺', name: 'APM' },
      { icon: '🏛️', name: 'ICU JPM' },
      { icon: '🌐', name: 'data.gov.my' },
      { icon: '📍', name: 'JAPEN / Map Partners' }
    ],
    mainPrinciple: 'MyCommunity simplifies whole-of-society collaboration. Official aid decisions and agency mandates remain with the authoritative parties.'
  },
  {
    id: 'smartagro',
    badge: 'Use Case 5',
    tagline: 'Smart Agriculture, Weather and Market Price Platform',
    summary: 'An integrated digital platform for farmers to plan crops, monitor weather/risks, check market prices and receive action recommendations — while helping government monitor the sector.',
    description: 'Smart Agro is a smart agriculture platform helping farmers plan crops, monitor weather and risks, check market prices and receive action recommendations. It also helps government monitor the agriculture sector and food security.',
    strategicValue: [
      { title: 'Farmers', desc: 'More accurate on-farm decisions' },
      { title: 'Government', desc: 'Sector monitoring and targeted intervention' },
      { title: 'Technical Agencies', desc: 'Data reference, alerts and technical advice' },
      { title: 'Market', desc: 'More transparent prices, demand and supply' }
    ],
    serviceFlow: [
      { step: 'Farmer Profile', agency: 'MyDigital ID', desc: 'Basic profile and identity verification' },
      { step: 'Plot & Crops', agency: 'Farmer', desc: 'Farm location and crop types' },
      { step: 'Field Data', agency: 'Sensor / Weather', desc: 'Soil, weather and IoT sensor data' },
      { step: 'Smart Analytics', agency: 'Platform', desc: 'Risk, suitability and forecasting' },
      { step: 'Recommendations & Alerts', agency: 'Agencies', desc: 'Actions, alerts and market prices' },
      { step: 'Agency Dashboard', agency: 'GovTech', desc: 'Monitoring and intervention' }
    ],
    principles: [
      'Farmer-centric',
      'Data-driven',
      'Respecting agency mandates',
      'Early warning and proactive action',
      'Controlled data sharing',
      'Phased implementation'
    ],
    mobileFeatures: [
      { icon: '📅', label: 'Crop Calendar' },
      { icon: '🌤️', label: 'Weather & Risk' },
      { icon: '💹', label: 'Market Prices' },
      { icon: '🐛', label: 'Pests & Diseases' },
      { icon: '🤝', label: 'Assistance' },
      { icon: '📊', label: 'Dashboard' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'KPKM / GovTech Malaysia' },
      { icon: '🌱', name: 'Department of Agriculture' },
      { icon: '☀️', name: 'METMalaysia' },
      { icon: '🏪', name: 'FAMA' },
      { icon: '🔬', name: 'MARDI' },
      { icon: '🔐', name: 'MyDigital ID' }
    ],
    supportAgencies: [
      { icon: '🌐', name: 'data.gov.my' },
      { icon: '👥', name: 'PADU / Ministry of Economy' },
      { icon: '🤝', name: 'Related Aid Agencies' },
      { icon: '📡', name: 'IoT / Soil Sensor Providers' },
      { icon: '📍', name: 'State / District Agencies' },
      { icon: '⚙️', name: 'Technology Partners' }
    ],
    mainPrinciple: 'Smart Agro provides access to information and recommendations. Official data and technical agency mandates remain with the respective authoritative sources.'
  }
];
