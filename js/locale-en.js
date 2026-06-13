const USE_CASES_EN = [
  {
    id: 'myanak',
    badge: 'Prototype 1',
    tagline: 'Early Child Birth Matters',
    summary: 'Applications, status checks, MyKid notifications, immunisation and aid references in one experience.',
    description: 'MyAnak helps parents manage early child birth matters — find information, apply, check status, receive notifications and take follow-up actions — without changing the decision authority of authoritative agencies.',
    strategicValue: [
      { title: 'Focus', desc: 'Applications, status checks, MyKid notifications, immunisation and aid references in one experience.' },
      { title: 'References / Ecosystem', desc: 'MOH, NRD, PADU/LHDN/JKM and related agencies.' },
      { title: 'Citizen Benefit', desc: 'Less repetitive entry and less channel confusion for birth-related matters.' },
      { title: 'Agency Mandate', desc: 'Official decisions, valid records and operations remain with authoritative agencies.' }
    ],
    serviceFlow: [
      { step: 'Citizen Needs', agency: 'Digital Channel', desc: 'Access information and start transactions via digital platform' },
      { step: 'Profile & Identity', agency: 'MyDigital ID', desc: 'Identity verification following the once-only principle' },
      { step: 'Official Agency Data', agency: 'MOH / NRD', desc: 'Integration of birth, immunisation and registration data' },
      { step: 'Analytics & Matching', agency: 'PADU / LHDN', desc: 'Household profile and aid eligibility with controlled privacy' },
      { step: 'Notification & Action', agency: 'Platform', desc: 'MyKid status, immunisation and follow-up reminders' },
      { step: 'Impact Reporting', agency: 'GovTech / Agencies', desc: 'Visibility of service gaps and implementation impact' }
    ],
    principles: [
      'Citizen-centric and easy to understand',
      'Official data and controlled sharing',
      'Does not take over agency mandates',
      'Proactive notifications and actions',
      'Phased implementation with continuous feedback'
    ],
    mobileFeatures: [
      { icon: '📋', label: 'Applications' },
      { icon: '🆔', label: 'MyKid Status' },
      { icon: '💉', label: 'Immunisation' },
      { icon: '🤝', label: 'Aid References' }
    ],
    coreAgencies: [
      { name: 'MOH (KKM)' },
      { name: 'NRD (JPN)' },
      { name: 'PADU' },
      { name: 'LHDN' },
      { name: 'JKM' }
    ],
    supportAgencies: [
      { name: 'MyDigital ID' },
      { name: 'MyGOV Malaysia' },
      { name: 'PTPTN' },
      { name: 'Tabung Haji' },
      { name: 'Related agencies' }
    ],
    mainPrinciple: 'MyAnak simplifies early child birth matters as a digital experience layer. Official decisions, data ownership and operations remain under authoritative agencies.'
  },
  {
    id: 'mymobility',
    badge: 'Prototype 2',
    tagline: 'Public Mobility Planning',
    summary: 'Routes, schedules, disruption status, fare estimates and more confident travel choices.',
    description: 'MyMobility helps citizens plan public journeys with greater confidence through integrated route, schedule, disruption and fare data — without replacing the role of transport operators.',
    strategicValue: [
      { title: 'Focus', desc: 'Routes, schedules, disruption status, fare estimates and more confident travel choices.' },
      { title: 'References / Ecosystem', desc: 'Open data, operators and mobility agencies.' },
      { title: 'Citizen Benefit', desc: 'Less waiting, less confusion and more accurate travel decisions.' },
      { title: 'Agency Mandate', desc: 'Official operations and mandates remain with operators and authorities.' }
    ],
    serviceFlow: [
      { step: 'Citizen Needs', agency: 'Digital Channel', desc: 'Destination search and journey planning' },
      { step: 'Profile & Identity', agency: 'MyDigital ID', desc: 'Personal access and travel preferences' },
      { step: 'Official Agency Data', agency: 'Operators / Open Data', desc: 'Official routes, schedules and operator status' },
      { step: 'Analytics & Matching', agency: 'Platform', desc: 'Multimodal route matching with privacy safeguards' },
      { step: 'Notification & Action', agency: 'Platform', desc: 'Disruption alerts, fare estimates and follow-up actions' },
      { step: 'Impact Reporting', agency: 'GovTech / MOT', desc: 'Aggregate analytics for mobility planning' }
    ],
    principles: [
      'Citizen-centric and easy to understand',
      'Official data and controlled sharing',
      'Does not take over operator mandates',
      'Proactive notifications and actions',
      'Phased implementation with continuous feedback'
    ],
    mobileFeatures: [
      { icon: '🗺️', label: 'Plan Journey' },
      { icon: '🚌', label: 'Routes & Schedules' },
      { icon: '⚠️', label: 'Disruption Status' },
      { icon: '💰', label: 'Fare Estimates' }
    ],
    coreAgencies: [
      { name: 'Open Data' },
      { name: 'Transport Operators' },
      { name: 'MOT' },
      { name: 'APAD' },
      { name: 'Prasarana / KTMB / ERL' }
    ],
    supportAgencies: [
      { name: 'Mobility Agencies' },
      { name: 'PayNet / DuitNow' },
      { name: 'Government Data Platform' },
      { name: 'GovTech Malaysia' }
    ],
    mainPrinciple: 'MyMobility unifies public mobility information as a digital experience layer. Official operations and mandates remain under operators and authoritative agencies.'
  },
  {
    id: 'mynotifikasi',
    badge: 'Prototype 3',
    tagline: 'Integrated Government Notifications',
    summary: 'Important information, reminders, appointments and user actions through appropriate chosen channels.',
    description: 'MyNotifikasi delivers important government information, reminders, appointments and follow-up actions to citizens through suitable digital channels — without taking over source agency mandates.',
    strategicValue: [
      { title: 'Focus', desc: 'Important information, reminders, appointments and user actions through appropriate chosen channels.' },
      { title: 'References / Ecosystem', desc: 'Source agencies, MyDigital ID/MyGov, SMS/Email/WhatsApp.' },
      { title: 'Citizen Benefit', desc: 'Status, references and important information are easier to understand and proactive.' },
      { title: 'Agency Mandate', desc: 'Official data and source agency mandates remain with authoritative parties.' }
    ],
    serviceFlow: [
      { step: 'Citizen Needs', agency: 'Digital Channel', desc: 'Proactive information delivery based on user needs' },
      { step: 'Profile & Identity', agency: 'MyDigital ID', desc: 'Identity verification and channel preferences' },
      { step: 'Official Agency Data', agency: 'Source Agencies', desc: 'Official information from MOH, Immigration, LHDN and others' },
      { step: 'Analytics & Matching', agency: 'PADU / Platform', desc: 'Targeting, privacy and delivery security' },
      { step: 'Notification & Action', agency: 'Multi-channel', desc: 'App, SMS, email, WhatsApp and follow-up actions' },
      { step: 'Impact Reporting', agency: 'Analytics', desc: 'Response, delivery and government communication impact' }
    ],
    principles: [
      'Citizen-centric and easy to understand',
      'Official data and controlled sharing',
      'Does not take over agency mandates',
      'Proactive notifications and actions',
      'Phased implementation with continuous feedback'
    ],
    mobileFeatures: [
      { icon: '🔴', label: 'Important Info' },
      { icon: '📅', label: 'Appointments' },
      { icon: '🔔', label: 'Reminders' },
      { icon: '✅', label: 'Follow-up Actions' }
    ],
    coreAgencies: [
      { name: 'Source Agencies' },
      { name: 'MyDigital ID' },
      { name: 'MyGov Malaysia' },
      { name: 'PADU' },
      { name: 'MOH (KKM)' }
    ],
    supportAgencies: [
      { name: 'SMS / Email / WhatsApp' },
      { name: 'Immigration Malaysia' },
      { name: 'LHDNM' },
      { name: 'PERKESO' },
      { name: 'JAPEN / PBT / GLC' }
    ],
    mainPrinciple: 'MyNotifikasi simplifies information delivery as an integrated notification layer. Official decisions and source agency mandates remain with authoritative parties.'
  },
  {
    id: 'mycommunity',
    badge: 'Prototype 4',
    tagline: 'NGO, Community & CSR Collaboration',
    summary: 'Aid matching, volunteering, community programmes, local announcements and social impact reporting.',
    description: 'MyCommunity connects citizens, NGOs, the corporate sector and government for aid matching, volunteering, community programmes and social impact reporting — in a whole-of-society collaborative ecosystem.',
    strategicValue: [
      { title: 'Focus', desc: 'Aid matching, volunteering, community programmes, local announcements and social impact reporting.' },
      { title: 'References / Ecosystem', desc: 'ROS/JKM, NGOs, GLC/CSR and related data.' },
      { title: 'Citizen Benefit', desc: 'Faster access to aid, programmes and verified volunteers.' },
      { title: 'Agency Mandate', desc: 'Official aid decisions and agency mandates remain with authoritative parties.' }
    ],
    serviceFlow: [
      { step: 'Citizen Needs', agency: 'Digital Channel', desc: 'Aid applications, volunteering and programme search' },
      { step: 'Profile & Identity', agency: 'MyGov / PADU', desc: 'Identity and organisation eligibility verification' },
      { step: 'Official Agency Data', agency: 'ROS / JKM', desc: 'NGO verification, programmes and official community data' },
      { step: 'Analytics & Matching', agency: 'Platform', desc: 'Aid, CSR and volunteer matching with controlled privacy' },
      { step: 'Notification & Action', agency: 'MyNotifikasi', desc: 'Local announcements and community follow-up actions' },
      { step: 'Impact Reporting', agency: 'ICU JPM', desc: 'Social impact, aid gaps and policy reporting' }
    ],
    principles: [
      'Citizen-centric and easy to understand',
      'Official data and controlled sharing',
      'Does not take over agency mandates',
      'Proactive notifications and actions',
      'Phased implementation with continuous feedback'
    ],
    mobileFeatures: [
      { icon: '📝', label: 'Aid Application' },
      { icon: '🙋', label: 'Volunteer' },
      { icon: '📣', label: 'Local Announcements' },
      { icon: '📊', label: 'Social Impact' }
    ],
    coreAgencies: [
      { name: 'ROS' },
      { name: 'JKM' },
      { name: 'NGO' },
      { name: 'GLC / CSR' },
      { name: 'PADU' }
    ],
    supportAgencies: [
      { name: 'Related Data' },
      { name: 'MyGov / MyDigital ID' },
      { name: 'MyNotifikasi' },
      { name: 'ICU JPM' },
      { name: 'data.gov.my' }
    ],
    mainPrinciple: 'MyCommunity simplifies whole-of-society collaboration as a community integration layer. Official aid decisions and agency mandates remain with authoritative parties.'
  },
  {
    id: 'smartagro',
    badge: 'Prototype 5',
    tagline: 'Agriculture, Weather & Market Prices',
    summary: 'Farmer profiles, field data, weather risks, market prices and suggestions for more accurate decisions.',
    description: 'Smart Agro helps farmers plan crops, monitor weather risks, check market prices and receive action recommendations — while helping government monitor the agriculture sector and food security.',
    strategicValue: [
      { title: 'Focus', desc: 'Farmer profiles, field data, weather risks, market prices and suggestions for more accurate decisions.' },
      { title: 'References / Ecosystem', desc: 'Technical agencies, field data and market data.' },
      { title: 'Citizen Benefit', desc: 'Farmers get weather, market prices and data-driven action recommendations.' },
      { title: 'Agency Mandate', desc: 'Official data and technical agency mandates remain with authoritative sources.' }
    ],
    serviceFlow: [
      { step: 'Citizen Needs', agency: 'Digital Channel', desc: 'Access to agriculture, weather and market information' },
      { step: 'Profile & Identity', agency: 'MyDigital ID', desc: 'Farmer profile and identity verification' },
      { step: 'Official Agency Data', agency: 'Technical Agencies', desc: 'Official weather, crop, market and field data' },
      { step: 'Analytics & Matching', agency: 'Platform', desc: 'Risk, crop suitability and intervention matching' },
      { step: 'Notification & Action', agency: 'Agencies / Platform', desc: 'Weather alerts, market prices and action suggestions' },
      { step: 'Impact Reporting', agency: 'GovTech / KPKM', desc: 'Sector monitoring, impact and targeted intervention' }
    ],
    principles: [
      'Citizen-centric and easy to understand',
      'Official data and controlled sharing',
      'Does not take over agency mandates',
      'Proactive notifications and actions',
      'Phased implementation with continuous feedback'
    ],
    mobileFeatures: [
      { icon: '👨‍🌾', label: 'Farmer Profile' },
      { icon: '🌤️', label: 'Weather Risk' },
      { icon: '💹', label: 'Market Prices' },
      { icon: '💡', label: 'Action Suggestions' }
    ],
    coreAgencies: [
      { name: 'Technical Agencies' },
      { name: 'Department of Agriculture' },
      { name: 'METMalaysia' },
      { name: 'FAMA' },
      { name: 'MARDI' }
    ],
    supportAgencies: [
      { name: 'Field Data' },
      { name: 'Market Data' },
      { name: 'data.gov.my' },
      { name: 'PADU' },
      { name: 'IoT / Technology Partners' }
    ],
    mainPrinciple: 'Smart Agro provides an agriculture analytics and recommendation layer. Official data, data ownership and operations remain under authoritative technical agencies.'
  }
];
