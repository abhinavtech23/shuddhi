import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'pa';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Landing Page
    'landing.smartCity': 'Smart City Initiative',
    'landing.heroTitle': 'Transform Your City\'s',
    'landing.heroSubtitle': 'Waste Management',
    'landing.heroDescription': 'Revolutionary QR-based tracking system enabling real-time monitoring, smart analytics, and efficient waste collection for modern cities.',
    'landing.adminLogin': 'Admin Login',
    'landing.wastePickerLogin': 'Waste Picker Login',
    'landing.citizenPortal': 'Citizen Portal',
    'landing.stats.bins': 'Smart Bins Deployed',
    'landing.stats.pickers': 'Waste Pickers Active',
    'landing.stats.efficiency': 'Collection Efficiency',
    'landing.stats.zones': 'City Zones Covered',
    'landing.features.title': 'Smart Features for Modern Cities',
    'landing.features.description': 'Our comprehensive waste management platform combines cutting-edge technology with practical solutions for cleaner, smarter cities.',
    'landing.qr.title': 'QR-Based Tracking',
    'landing.qr.description': 'Every waste bin equipped with QR codes for real-time monitoring and collection tracking.',
    'landing.analytics.title': 'Smart Analytics',
    'landing.analytics.description': 'AI-powered insights for optimal waste collection routes and predictive maintenance.',
    'landing.tracking.title': 'Live Location Tracking',
    'landing.tracking.description': 'Real-time GPS tracking of waste collection vehicles and bin status updates.',
    'landing.gamification.title': 'Gamification',
    'landing.gamification.description': 'Reward system for waste pickers and citizens promoting cleaner neighborhoods.',
    'landing.howItWorks': 'How It Works',
    'landing.processDescription': 'Simple, efficient, and transparent waste management process',
    'landing.step1.title': 'QR Scan',
    'landing.step1.description': 'Waste pickers scan QR codes on bins to log collection data',
    'landing.step2.title': 'Real-time Tracking',
    'landing.step2.description': 'Live updates on collection status and GPS location tracking',
    'landing.step3.title': 'Smart Analytics',
    'landing.step3.description': 'AI processes data to optimize routes and predict maintenance',
    'landing.cta.title': 'Ready to Transform Your City?',
    'landing.cta.description': 'Join thousands of cities already using our smart waste management platform to create cleaner, more efficient urban environments.',
    'landing.cta.viewInsights': 'View AI Insights',
    'landing.cta.getStarted': 'Get Started',
    
    // Common
    'common.language': 'Language',
    'common.login': 'Login',
    'common.logout': 'Log Out',
    'common.dashboard': 'Dashboard',
    'common.reports': 'Reports',
    'common.settings': 'Settings',
  },
  hi: {
    // Landing Page
    'landing.smartCity': 'स्मार्ट सिटी पहल',
    'landing.heroTitle': 'अपने शहर का',
    'landing.heroSubtitle': 'कचरा प्रबंधन बदलें',
    'landing.heroDescription': 'क्रांतिकारी QR-आधारित ट्रैकिंग सिस्टम जो आधुनिक शहरों के लिए रीयल-टाइम मॉनिटरिंग, स्मार्ट एनालिटिक्स और कुशल कचरा संग्रह की सुविधा देता है।',
    'landing.adminLogin': 'व्यवस्थापक लॉगिन',
    'landing.wastePickerLogin': 'कूड़ा बीनने वाला लॉगिन',
    'landing.citizenPortal': 'नागरिक पोर्टल',
    'landing.stats.bins': 'स्मार्ट बिन तैनात',
    'landing.stats.pickers': 'कूड़ा बीनने वाले सक्रिय',
    'landing.stats.efficiency': 'संग्रह दक्षता',
    'landing.stats.zones': 'शहरी क्षेत्र कवर',
    'landing.features.title': 'आधुनिक शहरों के लिए स्मार्ट विशेषताएं',
    'landing.features.description': 'हमारा व्यापक कचरा प्रबंधन प्लेटफॉर्म साफ, स्मार्ट शहरों के लिए अत्याधुनिक तकनीक और व्यावहारिक समाधानों को जोड़ता है।',
    'landing.qr.title': 'QR-आधारित ट्रैकिंग',
    'landing.qr.description': 'रीयल-टाइम मॉनिटरिंग और संग्रह ट्रैकिंग के लिए QR कोड से सुसज्जित हर कचरा बिन।',
    'landing.analytics.title': 'स्मार्ट एनालिटिक्स',
    'landing.analytics.description': 'इष्टतम कचरा संग्रह मार्गों और भविष्यवाणी रखरखाव के लिए AI-संचालित अंतर्दृष्टि।',
    'landing.tracking.title': 'लाइव स्थान ट्रैकिंग',
    'landing.tracking.description': 'कचरा संग्रह वाहनों की रीयल-टाइम GPS ट्रैकिंग और बिन स्थिति अपडेट।',
    'landing.gamification.title': 'गेमिफिकेशन',
    'landing.gamification.description': 'साफ पड़ोस को बढ़ावा देने वाले कूड़ा बीनने वालों और नागरिकों के लिए पुरस्कार प्रणाली।',
    'landing.howItWorks': 'यह कैसे काम करता है',
    'landing.processDescription': 'सरल, कुशल और पारदर्शी कचरा प्रबंधन प्रक्रिया',
    'landing.step1.title': 'QR स्कैन',
    'landing.step1.description': 'कूड़ा बीनने वाले संग्रह डेटा लॉग करने के लिए बिन पर QR कोड स्कैन करते हैं',
    'landing.step2.title': 'रीयल-टाइम ट्रैकिंग',
    'landing.step2.description': 'संग्रह स्थिति और GPS स्थान ट्रैकिंग पर लाइव अपडेट',
    'landing.step3.title': 'स्मार्ट एनालिटिक्स',
    'landing.step3.description': 'AI मार्गों को अनुकूलित करने और रखरखाव की भविष्यवाणी करने के लिए डेटा को संसाधित करता है',
    'landing.cta.title': 'अपने शहर को बदलने के लिए तैयार हैं?',
    'landing.cta.description': 'साफ, अधिक कुशल शहरी वातावरण बनाने के लिए हमारे स्मार्ट कचरा प्रबंधन प्लेटफॉर्म का उपयोग करने वाले हजारों शहरों में शामिल हों।',
    'landing.cta.viewInsights': 'AI अंतर्दृष्टि देखें',
    'landing.cta.getStarted': 'शुरू करें',
    
    // Common
    'common.language': 'भाषा',
    'common.login': 'लॉगिन',
    'common.logout': 'लॉग आउट',
    'common.dashboard': 'डैशबोर्ड',
    'common.reports': 'रिपोर्ट्स',
    'common.settings': 'सेटिंग्स',
  },
  ta: {
    // Landing Page
    'landing.smartCity': 'ஸ்மார்ட் நகர முயற்சி',
    'landing.heroTitle': 'உங்கள் நகரத்தின்',
    'landing.heroSubtitle': 'கழிவு மேலாண்மையை மாற்றுங்கள்',
    'landing.heroDescription': 'நவீன நகரங்களுக்கு உண்மை நேர கண்காணிப்பு, ஸ்மார்ட் பகுப்பாய்வு மற்றும் திறமையான கழிவு சேகரிப்பை செயல்படுத்தும் புரட்சிகர QR அடிப்படையிலான கண்காணிப்பு அமைப்பு.',
    'landing.adminLogin': 'நிர்வாக உள்நுழைவு',
    'landing.wastePickerLogin': 'கழிவு சேகரிப்பாளர் உள்நுழைவு',
    'landing.citizenPortal': 'குடிமக்கள் போர்ட்டல்',
    'landing.stats.bins': 'ஸ்மார்ட் பின்கள் பயன்படுத்தப்பட்டன',
    'landing.stats.pickers': 'கழிவு சேகரிப்பாளர்கள் செயலில்',
    'landing.stats.efficiency': 'சேகரிப்பு திறன்',
    'landing.stats.zones': 'நகர மண்டலங்கள் மூடப்பட்டன',
    'landing.features.title': 'நவீன நகரங்களுக்கான ஸ்மார்ட் அம்சங்கள்',
    'landing.features.description': 'எங்கள் விரிவான கழிவு மேலாண்மை தளம் சுத்தமான, ஸ்மார்ட் நகரங்களுக்கு அதிநவீன தொழில்நுட்பம் மற்றும் நடைமுறை தீர்வுகளை இணைக்கிறது.',
    'landing.qr.title': 'QR அடிப்படையிலான கண்காணிப்பு',
    'landing.qr.description': 'உண்மை நேர கண்காணிப்பு மற்றும் சேகரிப்பு கண்காணிப்புக்காக QR குறியீடுகளுடன் பொருத்தப்பட்ட ஒவ்வொரு கழிவு பின்.',
    'landing.analytics.title': 'ஸ்மார்ட் பகுப்பாய்வு',
    'landing.analytics.description': 'உகந்த கழிவு சேகரிப்பு பாதைகள் மற்றும் முன்கணிப்பு பராமரிப்புக்கான AI-இயங்கும் நுண்ணறிவு.',
    'landing.tracking.title': 'நேரடி இடம் கண்காணிப்பு',
    'landing.tracking.description': 'கழிவு சேகரிப்பு வாகனங்களின் உண்மை நேர GPS கண்காணிப்பு மற்றும் பின் நிலை புதுப்பிப்புகள்.',
    'landing.gamification.title': 'விளையாட்டுமயமாக்கல்',
    'landing.gamification.description': 'சுத்தமான பகுதிகளை ஊக்குவிக்கும் கழிவு சேகரிப்பாளர்கள் மற்றும் குடிமக்களுக்கான வெகுமதி அமைப்பு.',
    'landing.howItWorks': 'இது எவ்வாறு செயல்படுகிறது',
    'landing.processDescription': 'எளிமையான, திறமையான மற்றும் வெளிப்படையான கழிவு மேலாண்மை செயல்முறை',
    'landing.step1.title': 'QR ஸ்கேன்',
    'landing.step1.description': 'கழிவு சேகரிப்பாளர்கள் சேகரிப்பு தரவை பதிவு செய்ய பின்களில் QR குறியீடுகளை ஸ்கேன் செய்கிறார்கள்',
    'landing.step2.title': 'உண்மை நேர கண்காணிப்பு',
    'landing.step2.description': 'சேகரிப்பு நிலை மற்றும் GPS இடம் கண்காணிப்பில் நேரடி புதுப்பிப்புகள்',
    'landing.step3.title': 'ஸ்மார்ட் பகுப்பாய்வு',
    'landing.step3.description': 'பாதைகளை மேம்படுத்தவும் பராமரிப்பை கணிக்கவும் AI தரவை செயலாக்குகிறது',
    'landing.cta.title': 'உங்கள் நகரத்தை மாற்ற தயாரா?',
    'landing.cta.description': 'சுத்தமான, மேலும் திறமையான நகர்ப்புற சூழல்களை உருவாக்க எங்கள் ஸ்மார்ட் கழிவு மேலாண்மை தளத்தை ஏற்கனவே பயன்படுத்தும் ஆயிரக்கணக்கான நகரங்களில் சேருங்கள்.',
    'landing.cta.viewInsights': 'AI நுண்ணறிவு காண்க',
    'landing.cta.getStarted': 'தொடங்குங்கள்',
    
    // Common
    'common.language': 'மொழி',
    'common.login': 'உள்நுழைவு',
    'common.logout': 'வெளியேறு',
    'common.dashboard': 'டாஷ்போர்டு',
    'common.reports': 'அறிக்கைகள்',
    'common.settings': 'அமைப்புகள்',
  },
  pa: {
    // Landing Page
    'landing.smartCity': 'ਸਮਾਰਟ ਸਿਟੀ ਪਹਿਲਕਦਮੀ',
    'landing.heroTitle': 'ਆਪਣੇ ਸ਼ਹਿਰ ਦੇ',
    'landing.heroSubtitle': 'ਕੂੜਾ ਪ੍ਰਬੰਧਨ ਨੂੰ ਬਦਲੋ',
    'landing.heroDescription': 'ਆਧੁਨਿਕ ਸ਼ਹਿਰਾਂ ਲਈ ਰੀਅਲ-ਟਾਈਮ ਨਿਗਰਾਨੀ, ਸਮਾਰਟ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਕੁਸ਼ਲ ਕੂੜਾ ਇਕੱਠਾ ਕਰਨ ਨੂੰ ਸਮਰੱਥ ਬਣਾਉਣ ਵਾਲਾ ਕ੍ਰਾਂਤੀਕਾਰੀ QR-ਅਧਾਰਿਤ ਟ੍ਰੈਕਿੰਗ ਸਿਸਟਮ।',
    'landing.adminLogin': 'ਪ੍ਰਸ਼ਾਸਕ ਲਾਗਇਨ',
    'landing.wastePickerLogin': 'ਕੂੜਾ ਚੁੱਕਣ ਵਾਲਾ ਲਾਗਇਨ',
    'landing.citizenPortal': 'ਨਾਗਰਿਕ ਪੋਰਟਲ',
    'landing.stats.bins': 'ਸਮਾਰਟ ਬਿਨ ਤਾਇਨਾਤ',
    'landing.stats.pickers': 'ਕੂੜਾ ਚੁੱਕਣ ਵਾਲੇ ਸਰਗਰਮ',
    'landing.stats.efficiency': 'ਇਕੱਤਰ ਕਰਨ ਦੀ ਕੁਸ਼ਲਤਾ',
    'landing.stats.zones': 'ਸ਼ਹਿਰੀ ਖੇਤਰ ਕਵਰ',
    'landing.features.title': 'ਆਧੁਨਿਕ ਸ਼ਹਿਰਾਂ ਲਈ ਸਮਾਰਟ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
    'landing.features.description': 'ਸਾਡਾ ਵਿਆਪਕ ਕੂੜਾ ਪ੍ਰਬੰਧਨ ਪਲੇਟਫਾਰਮ ਸਾਫ਼, ਸਮਾਰਟ ਸ਼ਹਿਰਾਂ ਲਈ ਅਤਿ-ਆਧੁਨਿਕ ਤਕਨਾਲੋਜੀ ਅਤੇ ਵਿਹਾਰਕ ਹੱਲਾਂ ਨੂੰ ਜੋੜਦਾ ਹੈ।',
    'landing.qr.title': 'QR-ਅਧਾਰਿਤ ਟ੍ਰੈਕਿੰਗ',
    'landing.qr.description': 'ਰੀਅਲ-ਟਾਈਮ ਨਿਗਰਾਨੀ ਅਤੇ ਇਕੱਤਰ ਟ੍ਰੈਕਿੰਗ ਲਈ QR ਕੋਡਾਂ ਨਾਲ ਲੈਸ ਹਰ ਕੂੜਾ ਬਿੰਨ।',
    'landing.analytics.title': 'ਸਮਾਰਟ ਵਿਸ਼ਲੇਸ਼ਣ',
    'landing.analytics.description': 'ਅਨੁਕੂਲ ਕੂੜਾ ਇਕੱਤਰ ਕਰਨ ਦੇ ਰੂਟਾਂ ਅਤੇ ਭਵਿੱਖਬਾਣੀ ਰੱਖ-ਰਖਾਅ ਲਈ AI-ਸੰਚਾਲਿਤ ਸੂਝ।',
    'landing.tracking.title': 'ਲਾਈਵ ਟਿਕਾਣਾ ਟ੍ਰੈਕਿੰਗ',
    'landing.tracking.description': 'ਕੂੜਾ ਇਕੱਤਰ ਕਰਨ ਵਾਲੇ ਵਾਹਨਾਂ ਦੀ ਰੀਅਲ-ਟਾਈਮ GPS ਟ੍ਰੈਕਿੰਗ ਅਤੇ ਬਿੰਨ ਸਥਿਤੀ ਅੱਪਡੇਟ।',
    'landing.gamification.title': 'ਖੇਲੀਕਰਨ',
    'landing.gamification.description': 'ਸਾਫ਼ ਗੁਆਂਢੀਆਂ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਨ ਵਾਲੇ ਕੂੜਾ ਚੁੱਕਣ ਵਾਲਿਆਂ ਅਤੇ ਨਾਗਰਿਕਾਂ ਲਈ ਇਨਾਮ ਸਿਸਟਮ।',
    'landing.howItWorks': 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
    'landing.processDescription': 'ਸਰਲ, ਕੁਸ਼ਲ ਅਤੇ ਪਾਰਦਰਸ਼ੀ ਕੂੜਾ ਪ੍ਰਬੰਧਨ ਪ੍ਰਕਿਰਿਆ',
    'landing.step1.title': 'QR ਸਕੈਨ',
    'landing.step1.description': 'ਕੂੜਾ ਚੁੱਕਣ ਵਾਲੇ ਇਕੱਤਰ ਡੇਟਾ ਲਾਗ ਕਰਨ ਲਈ ਬਿੰਨਾਂ ਤੇ QR ਕੋਡ ਸਕੈਨ ਕਰਦੇ ਹਨ',
    'landing.step2.title': 'ਰੀਅਲ-ਟਾਈਮ ਟ੍ਰੈਕਿੰਗ',
    'landing.step2.description': 'ਇਕੱਤਰ ਸਥਿਤੀ ਅਤੇ GPS ਟਿਕਾਣਾ ਟ੍ਰੈਕਿੰਗ ਤੇ ਲਾਈਵ ਅੱਪਡੇਟ',
    'landing.step3.title': 'ਸਮਾਰਟ ਵਿਸ਼ਲੇਸ਼ਣ',
    'landing.step3.description': 'AI ਰੂਟਾਂ ਨੂੰ ਅਨੁਕੂਲਿਤ ਕਰਨ ਅਤੇ ਰੱਖ-ਰਖਾਅ ਦੀ ਭਵਿੱਖਬਾਣੀ ਕਰਨ ਲਈ ਡੇਟਾ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰਦਾ ਹੈ',
    'landing.cta.title': 'ਆਪਣੇ ਸ਼ਹਿਰ ਨੂੰ ਬਦਲਣ ਲਈ ਤਿਆਰ ਹੋ?',
    'landing.cta.description': 'ਸਾਫ਼, ਵਧੇਰੇ ਕੁਸ਼ਲ ਸ਼ਹਿਰੀ ਵਾਤਾਵਰਣ ਬਣਾਉਣ ਲਈ ਸਾਡੇ ਸਮਾਰਟ ਕੂੜਾ ਪ੍ਰਬੰਧਨ ਪਲੇਟਫਾਰਮ ਦੀ ਵਰਤੋਂ ਕਰ ਰਹੇ ਹਜ਼ਾਰਾਂ ਸ਼ਹਿਰਾਂ ਵਿਚ ਸ਼ਾਮਲ ਹੋਵੋ।',
    'landing.cta.viewInsights': 'AI ਸੂਝ ਵੇਖੋ',
    'landing.cta.getStarted': 'ਸ਼ੁਰੂ ਕਰੋ',
    
    // Common
    'common.language': 'ਭਾਸ਼ਾ',
    'common.login': 'ਲਾਗਇਨ',
    'common.logout': 'ਲਾਗ ਆਊਟ',
    'common.dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'common.reports': 'ਰਿਪੋਰਟਾਂ',
    'common.settings': 'ਸੈਟਿੰਗਾਂ',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};