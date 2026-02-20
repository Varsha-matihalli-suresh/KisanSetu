import { useState, useEffect, useRef } from "react";
// Note: In production, replace useState("login") with useStore() hook from hooks/useStore.ts

// ─── THEME ───────────────────────────────────────────────────────────────────
const C = {
  bg: "#0E0A1A",
  bgCard: "#160E2A",
  bgGlass: "rgba(255,255,255,0.04)",
  saffron: "#FF9933",
  saffronLight: "#FFB347",
  indigo: "#6C63FF",
  indigoDark: "#4F46E5",
  terracotta: "#E05C3A",
  terracottaLight: "#FF7A5C",
  teal: "#0DD4C8",
  tealDark: "#0AADA2",
  cream: "#FFF8EE",
  muted: "rgba(255,255,255,0.45)",
  border: "rgba(255,255,255,0.09)",
  danger: "#FF4D4D",
  gold: "#FFD700",
};

// ─── TRANSLATIONS ────────────────────────────────────────────────────────────
const T = {
  English: {
    tagline: "India's Agri-Tech Revolution", hero: ["Where Farms Meet", "Future Technology"],
    heroDesc: "Sensor-less precision farming, AI crop diagnostics, blockchain-verified quality, and group-buy marketplaces — empowering 140M+ Indian farmers.",
    nav: ["Home", "AI Lab", "Dashboard", "Marketplace", "Trace", "Community", "Audit", "News"],
    scanCrop: "🔬 Scan a Crop", sellHarvest: "🛒 Sell Harvest", viewDash: "📊 View Dashboard",
    features: "One Platform, Infinite Solutions", featuresub: "Designed for Bharat's farming future",
    stats: ["Farmers Onboarded", "GMV Transacted", "AI Diagnosis Accuracy", "Pan-India Coverage"],
    featCards: [
      { title: "Virtual Soil Sensor", desc: "Satellite NDVI + 10yr weather data predicts soil moisture & nitrogen without any hardware. Sensor-less precision farming!" },
      { title: "AI Crop Diagnostics", desc: "Upload a leaf photo, Gemini AI identifies disease in seconds and connects you to the nearest cure supplier." },
      { title: "Group-Buy Market", desc: "Auto-groups nearby farmers for bulk deals. 5 tomato sellers become one mega-listing for BigBasket & Reliance Fresh." },
      { title: "Blockchain Quality Lock", desc: "AI grades your produce. That grade is cryptographically locked into a digital certificate buyers must honor." },
      { title: "Farm Audit Centre", desc: "Real-time compliance tracking, quality audit history, and tamper-proof blockchain audit trail." },
      { title: "AI Community", desc: "Ask questions in Hindi, Tamil, Telugu, Kannada, Marathi or English. Gemini answers in your language, 24/7." },
    ],
    ailab: "AI Diagnostic Lab", ailabDesc: "Upload a crop photo → AI identifies disease → Get cure in 3 seconds",
    poweredBy: "AI Diagnostic Lab", dropPhoto: "Drop your crop photo here",
    dropSub: "Supports JPG, PNG, WEBP — max 10MB", choosePhoto: "Choose Photo",
    analyzeText: "Gemini AI is analyzing your crop...", spectral: "% — Multi-spectral analysis...",
    detected: "DETECTED DISEASE", aiConfidence: "AI Confidence", severity: "Severity",
    cure: "Recommended Cure", cost: "Estimated Cost", buyBtn: "Buy", scanAnother: "← Scan Another Crop",
    aiGrade: "AI Quality Grade", blockchainGen: "Blockchain Certificate Generated", viewCert: "View Certificate →",
    dashboard: "Precision Dashboard", dashDesc: "🛰️ Sensor-less Virtual Farming — Satellite + OpenWeather API",
    liveLabel: "LIVE — Dharwad, Karnataka", soilMoist: "Soil Moisture (Virtual)",
    nitrogenLabel: "Nitrogen Level", ndviLabel: "NDVI Greenness", waterTime: "Best Water Time",
    irrigWarn: "⚠️ Irrigation recommended", irrigOk: "✅ Optimal range",
    nitrogenWarn: "⚠️ Apply fertilizer", nitrogenOk: "✅ Adequate",
    ndviSub: "📡 Sentinel-2 satellite data", waterSub: "🌤️ Low evaporation window",
    soilGauge: "💧 Virtual Soil Moisture", weatherTitle: "🌤️ Today's Weather Forecast",
    startIrrig: "▶️ Start Smart Irrigation", stopIrrig: "⏹ Stop Irrigation",
    alertTitle: "Smart Alert: Light Frost Expected",
    alertDesc: "Satellite thermal data indicates possible frost in next 48hrs for Dharwad region. Consider covering sensitive crops.",
    setReminder: "Set Reminder",
    marketplace: "Agri Marketplace", marketDesc: "🤝 AI-verified quality tags · Group-Buy deals · Direct from farm",
    cartLabel: "Cart", addCart: "Add to Cart 🛒", available: "Available", groupBuy: "Group Buy",
    filterAll: "All", filterVeg: "Vegetables", filterFruit: "Fruits", filterGrain: "Grains", filterLeafy: "Leafy",
    traceTitle: "Traceability Scanner", traceDesc: "Enter a Batch ID or scan a QR code to trace your produce journey",
    farmToFork: "🔍 Farm-to-Fork Transparency", tracePlaceholder: "Enter Batch ID (e.g. KS-A4F2C8)...",
    traceBtn: "🔍 Trace", traceHint: "Try: KS-A4F2C8", queryChain: "Querying blockchain ledger...",
    batchId: "BATCH ID", aiCertified: "AI Certified", journeyTitle: "Journey Timeline",
    product: "🥭 Product", farmer: "👨‍🌾 Farmer", origin: "📍 Origin", blockStatus: "🔐 Status",
    blockVerified: "Blockchain Verified ✓",
    community: "Farmer Community", communityDesc: "Ask questions in your language — AI responds in seconds",
    geminiPowered: "💬 Gemini AI Powered", askPlaceholder: "Ask anything...",
    quickQ: ["🌱 Best time to sow wheat?", "💧 How much to irrigate today?", "💰 Today's mandi prices?", "🐛 How to prevent pest attacks?"],
    auditTitle: "Farm Audit Centre", auditDesc: "Compliance checks, AI quality audit history & blockchain trail",
    blockchainBacked: "📋 Blockchain-Backed", exportReport: "📥 Export Report",
    auditSummary: ["Total Audits", "Passed", "Warnings", "Failed"],
    auditChecklist: "Audit Checklist", blockHash: "🔐 BLOCKCHAIN HASH",
    immutable: "Immutable · Tamper-proof", downloadPdf: "📄 Download PDF", shareCert: "🔗 Share Certificate",
    auditDetail: "Audit Details",
    newsTitle: "Agri News & Markets", newsLive: "Live Updates", newsFeedTab: "📰 News Feed", mandiTab: "📊 Mandi Prices",
    mandiLive: "Mandi Live", updatedNow: "Updated: just now", trending: "🔥 Trending",
    weatherToday: "Today · Dharwad", farmingTip: "Farming tip:", farmingTipText: "Good day for spraying — low humidity reduces pesticide evaporation. Wind speed is ideal.",
    mandiNote: "Mandi prices updated every", mandiMin: "15 minutes", mandiVia: "via AGMARKNET integration · Data as of",
    logout: "Logout", welcome: "Welcome back,", greeting: "Good farming day! 🌾",
    selectLang: "Choose Your Language", selectLangDesc: "KisanSetu speaks your language. Pick one to continue.",
    continue: "Continue →", loginTitle: "Welcome to KisanSetu", loginDesc: "India's smartest farming platform",
    phone: "Mobile Number", otp: "OTP", sendOTP: "Send OTP", login: "Login", orDemo: "or use demo",
    rememberMe: "Remember this account for", rememberDays: "30 days",
    switchLang: "Switch Language", emailAddr: "Email Address", password: "Password", forgotPass: "Forgot password?",
    noAccount: "Don't have an account?", registerFree: "Register Free", googleConnect: "Connecting to Google...",
    googleDesc: "Click the Google tab above to sign in instantly with your Google account",
    continueGoogle: "🇬 Continue with Google", resendOTP: "Resend OTP", signIn: "Sign In →", quickDemo: "⚡ Quick Demo Login",
    explore: "Explore →", copyright: "© 2026 KisanSetu Technologies Pvt. Ltd. · Made in India 🇮🇳",
    stack: "Stack: React · FastAPI · Gemini AI · Satellite APIs",
    footerDesc: "Bridging India's farmers with technology, transparency, and fair markets. Built with 💚 for Bharat.",
    footerPlatform: "Platform", footerCompany: "Company", footerSupport: "Support",
  },

  हिंदी: {
    tagline: "भारत की कृषि-तकनीक क्रांति", hero: ["जहाँ खेत मिलते हैं", "भविष्य की तकनीक से"],
    heroDesc: "सेंसर-रहित सटीक खेती, AI फसल निदान, ब्लॉकचेन-सत्यापित गुणवत्ता — 14 करोड़+ किसानों को सशक्त बनाना।",
    nav: ["होम", "AI लैब", "डैशबोर्ड", "बाज़ार", "ट्रेस", "समुदाय", "ऑडिट", "समाचार"],
    scanCrop: "🔬 फसल स्कैन करें", sellHarvest: "🛒 उपज बेचें", viewDash: "📊 डैशबोर्ड देखें",
    features: "एक मंच, अनंत समाधान", featuresub: "भारत के कृषि भविष्य के लिए",
    stats: ["किसान पंजीकृत", "GMV लेनदेन", "AI निदान सटीकता", "राष्ट्रव्यापी कवरेज"],
    featCards: [
      { title: "वर्चुअल मिट्टी सेंसर", desc: "सैटेलाइट NDVI + 10 साल का मौसम डेटा बिना किसी हार्डवेयर के मिट्टी की नमी और नाइट्रोजन का अनुमान लगाता है।" },
      { title: "AI फसल निदान", desc: "पत्ते की फोटो अपलोड करें, Gemini AI सेकंडों में रोग पहचाने और नजदीकी इलाज आपूर्तिकर्ता से जोड़े।" },
      { title: "समूह-खरीद बाज़ार", desc: "पास के किसानों को बल्क डील के लिए अपने आप जोड़ता है। 5 टमाटर बेचने वाले एक बड़ी लिस्टिंग बन जाते हैं।" },
      { title: "ब्लॉकचेन गुणवत्ता लॉक", desc: "AI आपकी उपज को ग्रेड करता है। वह ग्रेड एक डिजिटल प्रमाणपत्र में क्रिप्टोग्राफिक रूप से लॉक होता है।" },
      { title: "फार्म ऑडिट केंद्र", desc: "वास्तविक समय अनुपालन ट्रैकिंग, गुणवत्ता ऑडिट इतिहास, और ब्लॉकचेन ट्रेल।" },
      { title: "AI समुदाय", desc: "हिंदी, तमिल, तेलुगू, कन्नड़, मराठी में प्रश्न पूछें। Gemini आपकी भाषा में 24/7 जवाब देता है।" },
    ],
    ailab: "AI निदान प्रयोगशाला", ailabDesc: "फसल की फोटो अपलोड करें → AI रोग पहचाने → 3 सेकंड में इलाज पाएं",
    poweredBy: "🔬 Gemini AI द्वारा संचालित", dropPhoto: "यहाँ फसल की फोटो छोड़ें",
    dropSub: "JPG, PNG, WEBP समर्थित — अधिकतम 10MB", choosePhoto: "फोटो चुनें",
    analyzeText: "Gemini AI आपकी फसल का विश्लेषण कर रहा है...", spectral: "% — बहु-स्पेक्ट्रल विश्लेषण...",
    detected: "पहचाना गया रोग", aiConfidence: "AI विश्वास", severity: "गंभीरता",
    cure: "अनुशंसित उपचार", cost: "अनुमानित लागत", buyBtn: "खरीदें", scanAnother: "← दूसरी फसल स्कैन करें",
    aiGrade: "AI गुणवत्ता ग्रेड", blockchainGen: "ब्लॉकचेन प्रमाणपत्र बना", viewCert: "प्रमाणपत्र देखें →",
    dashboard: "सटीक डैशबोर्ड", dashDesc: "🛰️ सेंसर-रहित वर्चुअल खेती — उपग्रह + मौसम API",
    liveLabel: "LIVE — धारवाड़, कर्नाटक", soilMoist: "मिट्टी की नमी (वर्चुअल)",
    nitrogenLabel: "नाइट्रोजन स्तर", ndviLabel: "NDVI हरियाली", waterTime: "सर्वोत्तम सिंचाई समय",
    irrigWarn: "⚠️ सिंचाई की सलाह", irrigOk: "✅ आदर्श स्तर",
    nitrogenWarn: "⚠️ खाद डालें", nitrogenOk: "✅ पर्याप्त",
    ndviSub: "📡 Sentinel-2 उपग्रह डेटा", waterSub: "🌤️ कम वाष्पीकरण खिड़की",
    soilGauge: "💧 वर्चुअल मिट्टी नमी", weatherTitle: "🌤️ आज का मौसम पूर्वानुमान",
    startIrrig: "▶️ स्मार्ट सिंचाई शुरू करें", stopIrrig: "⏹ सिंचाई रोकें",
    alertTitle: "स्मार्ट अलर्ट: हल्का पाला संभव",
    alertDesc: "सैटेलाइट थर्मल डेटा अगले 48 घंटों में पाले का संकेत देता है। संवेदनशील फसलों को ढकें।",
    setReminder: "रिमाइंडर सेट करें",
    marketplace: "कृषि बाज़ार", marketDesc: "🤝 AI-सत्यापित गुणवत्ता · समूह-खरीद सौदे · सीधे खेत से",
    cartLabel: "कार्ट", addCart: "कार्ट में जोड़ें 🛒", available: "उपलब्ध", groupBuy: "समूह खरीद",
    filterAll: "सभी", filterVeg: "सब्जियाँ", filterFruit: "फल", filterGrain: "अनाज", filterLeafy: "पत्तेदार",
    traceTitle: "ट्रेसेबिलिटी स्कैनर", traceDesc: "बैच आईडी दर्ज करें या QR स्कैन करें",
    farmToFork: "🔍 खेत-से-थाली पारदर्शिता", tracePlaceholder: "बैच ID दर्ज करें (जैसे KS-A4F2C8)...",
    traceBtn: "🔍 ट्रेस", traceHint: "आज़माएं: KS-A4F2C8", queryChain: "ब्लॉकचेन लेजर क्वेरी हो रहा है...",
    batchId: "बैच ID", aiCertified: "AI प्रमाणित", journeyTitle: "यात्रा टाइमलाइन",
    product: "🥭 उत्पाद", farmer: "👨‍🌾 किसान", origin: "📍 उत्पत्ति", blockStatus: "🔐 स्थिति",
    blockVerified: "ब्लॉकचेन सत्यापित ✓",
    community: "किसान समुदाय", communityDesc: "अपनी भाषा में प्रश्न पूछें — AI सेकंडों में जवाब दे",
    geminiPowered: "💬 Gemini AI संचालित", askPlaceholder: "कुछ भी पूछें...",
    quickQ: ["🌱 गेहूं बोने का सबसे अच्छा समय?", "💧 आज कितनी सिंचाई करें?", "💰 आज के मंडी भाव?", "🐛 कीट हमले से कैसे बचें?"],
    auditTitle: "फार्म ऑडिट केंद्र", auditDesc: "अनुपालन जाँच, AI गुणवत्ता इतिहास और ब्लॉकचेन ट्रेल",
    blockchainBacked: "📋 ब्लॉकचेन समर्थित", exportReport: "📥 रिपोर्ट निर्यात करें",
    auditSummary: ["कुल ऑडिट", "उत्तीर्ण", "चेतावनी", "असफल"],
    auditChecklist: "ऑडिट चेकलिस्ट", blockHash: "🔐 ब्लॉकचेन हैश",
    immutable: "अपरिवर्तनीय · छेड़छाड़-रोधी", downloadPdf: "📄 PDF डाउनलोड करें", shareCert: "🔗 प्रमाणपत्र शेयर करें",
    auditDetail: "ऑडिट विवरण",
    newsTitle: "कृषि समाचार और बाज़ार", newsLive: "लाइव अपडेट", newsFeedTab: "📰 समाचार", mandiTab: "📊 मंडी भाव",
    mandiLive: "मंडी लाइव", updatedNow: "अभी अपडेट हुआ", trending: "🔥 ट्रेंडिंग",
    weatherToday: "आज · धारवाड़", farmingTip: "खेती टिप:", farmingTipText: "स्प्रे के लिए अच्छा दिन — कम नमी से कीटनाशक का वाष्पीकरण कम होता है।",
    mandiNote: "मंडी भाव हर", mandiMin: "15 मिनट", mandiVia: "में AGMARKNET के माध्यम से अपडेट · डेटा",
    logout: "लॉगआउट", welcome: "वापस स्वागत है,", greeting: "खेती का अच्छा दिन! 🌾",
    selectLang: "अपनी भाषा चुनें", selectLangDesc: "KisanSetu आपकी भाषा बोलता है।",
    continue: "जारी रखें →", loginTitle: "KisanSetu में आपका स्वागत है", loginDesc: "भारत का सबसे स्मार्ट कृषि मंच",
    phone: "मोबाइल नंबर", otp: "OTP", sendOTP: "OTP भेजें", login: "लॉगिन", orDemo: "या डेमो का उपयोग करें",
    rememberMe: "इस खाते को याद रखें", rememberDays: "30 दिनों के लिए",
    switchLang: "भाषा बदलें", emailAddr: "ईमेल पता", password: "पासवर्ड", forgotPass: "पासवर्ड भूल गए?",
    noAccount: "खाता नहीं है?", registerFree: "मुफ़्त पंजीकरण", googleConnect: "Google से जुड़ रहे हैं...",
    googleDesc: "Google खाते से तुरंत साइन इन करने के लिए ऊपर Google टैब पर क्लिक करें",
    continueGoogle: "🇬 Google से जारी रखें", resendOTP: "OTP फिर भेजें", signIn: "साइन इन →", quickDemo: "⚡ त्वरित डेमो लॉगिन",
    explore: "जानें →", copyright: "© 2026 KisanSetu Technologies Pvt. Ltd. · 🇮🇳 भारत में बना",
    stack: "Stack: React · FastAPI · Gemini AI · Satellite APIs",
    footerDesc: "तकनीक, पारदर्शिता और उचित बाज़ारों से भारत के किसानों को जोड़ना।",
    footerPlatform: "प्लेटफ़ॉर्म", footerCompany: "कंपनी", footerSupport: "सहायता",
  },

  ಕನ್ನಡ: {
    tagline: "ಭಾರತದ ಕೃಷಿ-ತಂತ್ರಜ್ಞಾನ ಕ್ರಾಂತಿ", hero: ["ಜಮೀನು ಭೇಟಿಯಾಗುವಲ್ಲಿ", "ಭವಿಷ್ಯದ ತಂತ್ರಜ್ಞಾನ"],
    heroDesc: "ಸಂವೇದಕ-ರಹಿತ ನಿಖರ ಕೃಷಿ, AI ಬೆಳೆ ರೋಗನಿರ್ಣಯ, ಬ್ಲಾಕ್‌ಚೈನ್ ಗುಣಮಟ್ಟ — 14 ಕೋಟಿ+ ರೈತರಿಗೆ ಶಕ್ತಿ.",
    nav: ["ಮನೆ", "AI ಲ್ಯಾಬ್", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ಮಾರುಕಟ್ಟೆ", "ಟ್ರೇಸ್", "ಸಮುದಾಯ", "ಆಡಿಟ್", "ಸುದ್ದಿ"],
    scanCrop: "🔬 ಬೆಳೆ ಸ್ಕ್ಯಾನ್", sellHarvest: "🛒 ಫಸಲು ಮಾರಿ", viewDash: "📊 ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    features: "ಒಂದು ವೇದಿಕೆ, ಅನಂತ ಪರಿಹಾರಗಳು", featuresub: "ಭಾರತದ ಕೃಷಿ ಭವಿಷ್ಯಕ್ಕಾಗಿ",
    stats: ["ರೈತರು ನೋಂದಾಯಿಸಲ್ಪಟ್ಟರು", "GMV ವಹಿವಾಟು", "AI ನಿಖರತೆ", "ರಾಷ್ಟ್ರವ್ಯಾಪಿ"],
    featCards: [
      { title: "ವರ್ಚುವಲ್ ಮಣ್ಣು ಸಂವೇದಕ", desc: "ಉಪಗ್ರಹ NDVI + 10 ವರ್ಷದ ಹವಾಮಾನ ಡೇಟಾ ಯಾವುದೇ ಹಾರ್ಡ್‌ವೇರ್ ಇಲ್ಲದೆ ಮಣ್ಣಿನ ತೇವ ಮತ್ತು ಸಾರಜನಕವನ್ನು ಅಂದಾಜಿಸುತ್ತದೆ." },
      { title: "AI ಬೆಳೆ ರೋಗನಿರ್ಣಯ", desc: "ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, Gemini AI ಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ರೋಗ ಗುರುತಿಸಿ ಹತ್ತಿರದ ಪರಿಹಾರ ಪೂರೈಕೆದಾರರನ್ನು ಜೋಡಿಸುತ್ತದೆ." },
      { title: "ಗುಂಪು-ಖರೀದಿ ಮಾರುಕಟ್ಟೆ", desc: "ಹತ್ತಿರದ ರೈತರನ್ನು ಬಲ್ಕ್ ಡೀಲ್‌ಗಾಗಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಗುಂಪು ಮಾಡುತ್ತದೆ." },
      { title: "ಬ್ಲಾಕ್‌ಚೈನ್ ಗುಣಮಟ್ಟ ಲಾಕ್", desc: "AI ನಿಮ್ಮ ಉತ್ಪನ್ನಕ್ಕೆ ಗ್ರೇಡ್ ನೀಡುತ್ತದೆ. ಆ ಗ್ರೇಡ್ ಡಿಜಿಟಲ್ ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಆಗಿ ಲಾಕ್ ಆಗಿರುತ್ತದೆ." },
      { title: "ಜಮೀನು ಆಡಿಟ್ ಕೇಂದ್ರ", desc: "ನೈಜ-ಸಮಯ ಅನುಸರಣೆ ಟ್ರ್ಯಾಕಿಂಗ್, ಗುಣಮಟ್ಟ ಆಡಿಟ್ ಇತಿಹಾಸ ಮತ್ತು ಬ್ಲಾಕ್‌ಚೈನ್ ಟ್ರೇಲ್." },
      { title: "AI ಸಮುದಾಯ", desc: "ಕನ್ನಡ, ಹಿಂದಿ, ತಮಿಳು, ತೆಲುಗು, ಮರಾಠಿಯಲ್ಲಿ ಕೇಳಿ. Gemini ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ 24/7 ಉತ್ತರಿಸುತ್ತದೆ." },
    ],
    ailab: "AI ರೋಗನಿರ್ಣಯ ಪ್ರಯೋಗಾಲಯ", ailabDesc: "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ → AI ರೋಗ ಗುರುತಿಸಿ → 3 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಪರಿಹಾರ",
    poweredBy: "🔬 Gemini AI ಚಾಲಿತ", dropPhoto: "ಇಲ್ಲಿ ಬೆಳೆ ಫೋಟೋ ಹಾಕಿ",
    dropSub: "JPG, PNG, WEBP ಬೆಂಬಲಿತ — ಗರಿಷ್ಠ 10MB", choosePhoto: "ಫೋಟೋ ಆಯ್ಕೆ",
    analyzeText: "Gemini AI ನಿಮ್ಮ ಬೆಳೆ ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...", spectral: "% — ಬಹು-ಸ್ಪೆಕ್ಟ್ರಲ್ ವಿಶ್ಲೇಷಣೆ...",
    detected: "ಪತ್ತೆಯಾದ ರೋಗ", aiConfidence: "AI ವಿಶ್ವಾಸ", severity: "ತೀವ್ರತೆ",
    cure: "ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆ", cost: "ಅಂದಾಜು ವೆಚ್ಚ", buyBtn: "ಖರೀದಿಸಿ", scanAnother: "← ಮತ್ತೊಂದು ಸ್ಕ್ಯಾನ್",
    aiGrade: "AI ಗುಣಮಟ್ಟ ಗ್ರೇಡ್", blockchainGen: "ಬ್ಲಾಕ್‌ಚೈನ್ ಪ್ರಮಾಣಪತ್ರ ರಚಿಸಲಾಗಿದೆ", viewCert: "ಪ್ರಮಾಣಪತ್ರ ನೋಡಿ →",
    dashboard: "ನಿಖರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", dashDesc: "🛰️ ಉಪಗ್ರಹ + ಹವಾಮಾನ API",
    liveLabel: "LIVE — ಧಾರವಾಡ, ಕರ್ನಾಟಕ", soilMoist: "ಮಣ್ಣಿನ ತೇವ (ವರ್ಚುವಲ್)",
    nitrogenLabel: "ಸಾರಜನಕ ಮಟ್ಟ", ndviLabel: "NDVI ಹಸಿರಿನ ಸೂಚ್ಯಂಕ", waterTime: "ನೀರಾವರಿ ಸರ್ವೋತ್ತಮ ಸಮಯ",
    irrigWarn: "⚠️ ನೀರಾವರಿ ಶಿಫಾರಸು", irrigOk: "✅ ಆದರ್ಶ ಮಟ್ಟ",
    nitrogenWarn: "⚠️ ಗೊಬ್ಬರ ಹಾಕಿ", nitrogenOk: "✅ ಸಾಕಾಗುತ್ತದೆ",
    ndviSub: "📡 Sentinel-2 ಉಪಗ್ರಹ ಡೇಟಾ", waterSub: "🌤️ ಕಡಿಮೆ ವಾಷ್ಪೀಕರಣ ಸಮಯ",
    soilGauge: "💧 ವರ್ಚುವಲ್ ಮಣ್ಣಿನ ತೇವ", weatherTitle: "🌤️ ಇಂದಿನ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
    startIrrig: "▶️ ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ಪ್ರಾರಂಭ", stopIrrig: "⏹ ನೀರಾವರಿ ನಿಲ್ಲಿಸಿ",
    alertTitle: "ಸ್ಮಾರ್ಟ್ ಎಚ್ಚರಿಕೆ: ಹಿಮ ಸಾಧ್ಯತೆ",
    alertDesc: "ಉಪಗ್ರಹ ಥರ್ಮಲ್ ಡೇಟಾ ಮುಂದಿನ 48 ಗಂಟೆಗಳಲ್ಲಿ ಹಿಮ ಸೂಚಿಸುತ್ತದೆ. ಸೂಕ್ಷ್ಮ ಬೆಳೆಗಳನ್ನು ಮುಚ್ಚಿ.",
    setReminder: "ರಿಮೈಂಡರ್ ಸೆಟ್ ಮಾಡಿ",
    marketplace: "ಕೃಷಿ ಮಾರುಕಟ್ಟೆ", marketDesc: "🤝 AI-ಪರಿಶೀಲಿತ ಗುಣಮಟ್ಟ · ಗುಂಪು ಖರೀದಿ · ನೇರ ಜಮೀನಿನಿಂದ",
    cartLabel: "ಕಾರ್ಟ್", addCart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ 🛒", available: "ಲಭ್ಯ", groupBuy: "ಗುಂಪು ಖರೀದಿ",
    filterAll: "ಎಲ್ಲಾ", filterVeg: "ತರಕಾರಿಗಳು", filterFruit: "ಹಣ್ಣುಗಳು", filterGrain: "ಧಾನ್ಯಗಳು", filterLeafy: "ಸೊಪ್ಪು",
    traceTitle: "ಟ್ರೇಸೆಬಿಲಿಟಿ ಸ್ಕ್ಯಾನರ್", traceDesc: "ಬ್ಯಾಚ್ ID ನಮೂದಿಸಿ ಅಥವಾ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
    farmToFork: "🔍 ಜಮೀನಿನಿಂದ ತಟ್ಟೆವರೆಗೆ", tracePlaceholder: "ಬ್ಯಾಚ್ ID ನಮೂದಿಸಿ...",
    traceBtn: "🔍 ಟ್ರೇಸ್", traceHint: "ಪ್ರಯತ್ನಿಸಿ: KS-A4F2C8", queryChain: "ಬ್ಲಾಕ್‌ಚೈನ್ ಲೆಜರ್ ಪ್ರಶ್ನಿಸಲಾಗುತ್ತಿದೆ...",
    batchId: "ಬ್ಯಾಚ್ ID", aiCertified: "AI ಪ್ರಮಾಣೀಕೃತ", journeyTitle: "ಪ್ರಯಾಣ ಟೈಮ್‌ಲೈನ್",
    product: "🥭 ಉತ್ಪನ್ನ", farmer: "👨‍🌾 ರೈತ", origin: "📍 ಮೂಲ", blockStatus: "🔐 ಸ್ಥಿತಿ",
    blockVerified: "ಬ್ಲಾಕ್‌ಚೈನ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ ✓",
    community: "ರೈತ ಸಮುದಾಯ", communityDesc: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಶ್ನಿಸಿ — AI ತಕ್ಷಣ ಉತ್ತರಿಸುತ್ತದೆ",
    geminiPowered: "💬 Gemini AI ಚಾಲಿತ", askPlaceholder: "ಏನಾದರೂ ಕೇಳಿ...",
    quickQ: ["🌱 ಗೋಧಿ ಬಿತ್ತಲು ಸೂಕ್ತ ಸಮಯ?", "💧 ಇಂದು ಎಷ್ಟು ನೀರಾವರಿ?", "💰 ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ?", "🐛 ಕೀಟ ದಾಳಿ ತಡೆಯುವುದು ಹೇಗೆ?"],
    auditTitle: "ಜಮೀನು ಆಡಿಟ್ ಕೇಂದ್ರ", auditDesc: "ಅನುಸರಣೆ ತಪಾಸಣೆ ಮತ್ತು ಬ್ಲಾಕ್‌ಚೈನ್ ಟ್ರೇಲ್",
    blockchainBacked: "📋 ಬ್ಲಾಕ್‌ಚೈನ್-ಬೆಂಬಲಿತ", exportReport: "📥 ವರದಿ ರಫ್ತು ಮಾಡಿ",
    auditSummary: ["ಒಟ್ಟು ಆಡಿಟ್", "ಉತ್ತೀರ್ಣ", "ಎಚ್ಚರಿಕೆ", "ವಿಫಲ"],
    auditChecklist: "ಆಡಿಟ್ ಪಟ್ಟಿ", blockHash: "🔐 ಬ್ಲಾಕ್‌ಚೈನ್ ಹ್ಯಾಶ್",
    immutable: "ಬದಲಾಯಿಸಲಾಗದ · ಛೇಡಿಕೆ-ನಿರೋಧಕ", downloadPdf: "📄 PDF ಡೌನ್‌ಲೋಡ್", shareCert: "🔗 ಪ್ರಮಾಣಪತ್ರ ಹಂಚಿ",
    auditDetail: "ಆಡಿಟ್ ವಿವರ",
    newsTitle: "ಕೃಷಿ ಸುದ್ದಿ ಮತ್ತು ಮಾರುಕಟ್ಟೆ", newsLive: "ನೇರ ಅಪ್‌ಡೇಟ್", newsFeedTab: "📰 ಸುದ್ದಿ", mandiTab: "📊 ಮಂಡಿ ಬೆಲೆ",
    mandiLive: "ಮಂಡಿ ನೇರ", updatedNow: "ಈಗಷ್ಟೇ ಅಪ್‌ಡೇಟ್", trending: "🔥 ಟ್ರೆಂಡಿಂಗ್",
    weatherToday: "ಇಂದು · ಧಾರವಾಡ", farmingTip: "ಕೃಷಿ ಸಲಹೆ:", farmingTipText: "ಸ್ಪ್ರೇಗೆ ಒಳ್ಳೆಯ ದಿನ — ಕಡಿಮೆ ಆರ್ದ್ರತೆ ಕೀಟನಾಶಕದ ಆವಿಯಾಗುವಿಕೆ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
    mandiNote: "ಮಂಡಿ ಬೆಲೆ ಪ್ರತಿ", mandiMin: "15 ನಿಮಿಷ", mandiVia: "AGMARKNET ಮೂಲಕ · ಡೇಟಾ",
    logout: "ಲಾಗ್‌ಔಟ್", welcome: "ಮರಳಿ ಸ್ವಾಗತ,", greeting: "ಒಳ್ಳೆಯ ಕೃಷಿ ದಿನ! 🌾",
    selectLang: "ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ", selectLangDesc: "KisanSetu ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡುತ್ತದೆ.",
    continue: "ಮುಂದುವರಿಸಿ →", loginTitle: "KisanSetu ಗೆ ಸ್ವಾಗತ", loginDesc: "ಭಾರತದ ಅತ್ಯಂತ ಬುದ್ಧಿವಂತ ಕೃಷಿ ವೇದಿಕೆ",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", otp: "OTP", sendOTP: "OTP ಕಳುಹಿಸಿ", login: "ಲಾಗಿನ್", orDemo: "ಅಥವಾ ಡೆಮೋ ಬಳಸಿ",
    rememberMe: "ಈ ಖಾತೆ ನೆನಪಿಡಿ", rememberDays: "30 ದಿನಗಳವರೆಗೆ",
    switchLang: "ಭಾಷೆ ಬದಲಿಸಿ", emailAddr: "ಇಮೇಲ್ ವಿಳಾಸ", password: "ಪಾಸ್‌ವರ್ಡ್", forgotPass: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?",
    noAccount: "ಖಾತೆ ಇಲ್ಲವೇ?", registerFree: "ಉಚಿತ ನೋಂದಣಿ", googleConnect: "Google ಗೆ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...",
    googleDesc: "Google ಖಾತೆಯಿಂದ ತಕ್ಷಣ ಸೈನ್ ಇನ್ ಮಾಡಲು ಮೇಲೆ Google ಟ್ಯಾಬ್ ಕ್ಲಿಕ್ ಮಾಡಿ",
    continueGoogle: "🇬 Google ನಿಂದ ಮುಂದುವರಿಸಿ", resendOTP: "OTP ಮತ್ತೆ ಕಳುಹಿಸಿ", signIn: "ಸೈನ್ ಇನ್ →", quickDemo: "⚡ ತ್ವರಿತ ಡೆಮೋ ಲಾಗಿನ್",
    explore: "ಅನ್ವೇಷಿಸಿ →", copyright: "© 2026 KisanSetu Technologies · 🇮🇳 ಭಾರತದಲ್ಲಿ ನಿರ್ಮಿಸಲಾಗಿದೆ",
    stack: "Stack: React · FastAPI · Gemini AI · Satellite APIs",
    footerDesc: "ತಂತ್ರಜ್ಞಾನ, ಪಾರದರ್ಶಕತೆ ಮತ್ತು ನ್ಯಾಯೋಚಿತ ಮಾರುಕಟ್ಟೆಗಳೊಂದಿಗೆ ಭಾರತದ ರೈತರನ್ನು ಸಂಪರ್ಕಿಸುವುದು.",
    footerPlatform: "ವೇದಿಕೆ", footerCompany: "ಕಂಪನಿ", footerSupport: "ಬೆಂಬಲ",
  },

  தமிழ்: {
    tagline: "இந்தியாவின் வேளாண் தொழில்நுட்ப புரட்சி", hero: ["விவசாயம் சந்திக்கும் இடம்", "எதிர்கால தொழில்நுட்பம்"],
    heroDesc: "சென்சார் இல்லாத துல்லிய வேளாண்மை, AI பயிர் கண்டறிதல், பிளாக்செயின் தரமான தரநிர்ணயம்.",
    nav: ["முகப்பு", "AI ஆய்வகம்", "டாஷ்போர்டு", "சந்தை", "சுவடு", "சமூகம்", "தணிக்கை", "செய்தி"],
    scanCrop: "🔬 பயிரை ஸ்கேன் செய்", sellHarvest: "🛒 அறுவடை விற்க", viewDash: "📊 டாஷ்போர்டு",
    features: "ஒரு தளம், எண்ணற்ற தீர்வுகள்", featuresub: "பாரதத்தின் வேளாண் எதிர்காலத்திற்காக",
    stats: ["விவசாயிகள் பதிவு", "GMV பரிவர்த்தனை", "AI துல்லியம்", "தேசிய கவரேஜ்"],
    featCards: [
      { title: "மெய்நிகர் மண் உணர்ி", desc: "செயற்கைக்கோள் NDVI + 10 ஆண்டு தரவு மண் ஈரப்பதம் மற்றும் நைட்ரஜனை கணக்கிடுகிறது." },
      { title: "AI பயிர் நோய் கண்டறிதல்", desc: "இலை புகைப்படம் பதிவேற்றவும், Gemini AI வினாடிகளில் நோய் கண்டறிந்து தீர்வு வழங்குகிறது." },
      { title: "கூட்டு-வாங்குதல் சந்தை", desc: "அருகிலுள்ள விவசாயிகளை தொகுப்பு ஒப்பந்தங்களுக்காக தானாக குழுவாக்குகிறது." },
      { title: "பிளாக்செயின் தர பூட்டு", desc: "AI உங்கள் விளைபொருளுக்கு தரம் வழங்குகிறது. அந்த தரம் டிஜிட்டல் சான்றிதழில் பூட்டப்படுகிறது." },
      { title: "பண்ணை தணிக்கை மையம்", desc: "நிகழ்நேர இணக்க கண்காணிப்பு, தர தணிக்கை வரலாறு மற்றும் பிளாக்செயின் தடயம்." },
      { title: "AI சமூகம்", desc: "தமிழ், ஹிந்தி, தெலுங்கு, கன்னடம், மராத்தியில் கேளுங்கள். Gemini 24/7 பதிலளிக்கும்." },
    ],
    ailab: "AI நோய் கண்டறிதல் ஆய்வகம்", ailabDesc: "புகைப்படம் பதிவேற்றவும் → AI நோய் கண்டறியும் → 3 வினாடியில் தீர்வு",
    poweredBy: "🔬 Gemini AI மூலம் இயக்கப்படுகிறது", dropPhoto: "இங்கே பயிர் புகைப்படம் போடுங்கள்",
    dropSub: "JPG, PNG, WEBP ஆதரிக்கப்படுகிறது — அதிகபட்சம் 10MB", choosePhoto: "புகைப்படம் தேர்வு",
    analyzeText: "Gemini AI உங்கள் பயிரை பகுப்பாய்கிறது...", spectral: "% — பல-நிறமாலை பகுப்பாய்வு...",
    detected: "கண்டறியப்பட்ட நோய்", aiConfidence: "AI நம்பிக்கை", severity: "தீவிரம்",
    cure: "பரிந்துரைக்கப்பட்ட சிகிச்சை", cost: "மதிப்பீட்டு செலவு", buyBtn: "வாங்கு", scanAnother: "← மற்றொன்று ஸ்கேன்",
    aiGrade: "AI தர மதிப்பீடு", blockchainGen: "பிளாக்செயின் சான்றிதழ் உருவாக்கப்பட்டது", viewCert: "சான்றிதழ் பார்க்க →",
    dashboard: "துல்லியம் டாஷ்போர்டு", dashDesc: "🛰️ செயற்கைக்கோள் + வானிலை API",
    liveLabel: "LIVE — தார்வாட், கர்நாடகா", soilMoist: "மண் ஈரப்பதம் (மெய்நிகர்)",
    nitrogenLabel: "நைட்ரஜன் அளவு", ndviLabel: "NDVI பசுமை குறியீடு", waterTime: "நீர்ப்பாசன சிறந்த நேரம்",
    irrigWarn: "⚠️ நீர்ப்பாசனம் பரிந்துரை", irrigOk: "✅ சிறந்த வரம்பு",
    nitrogenWarn: "⚠️ உரம் இடுக", nitrogenOk: "✅ போதுமானது",
    ndviSub: "📡 Sentinel-2 செயற்கைக்கோள் தரவு", waterSub: "🌤️ குறைந்த ஆவியாதல் நேரம்",
    soilGauge: "💧 மெய்நிகர் மண் ஈரப்பதம்", weatherTitle: "🌤️ இன்றைய வானிலை முன்னறிவிப்பு",
    startIrrig: "▶️ நீர்ப்பாசனம் தொடங்கு", stopIrrig: "⏹ நீர்ப்பாசனம் நிறுத்து",
    alertTitle: "அதிரடி எச்சரிக்கை: இலேசான மழை எதிர்பார்ப்பு",
    alertDesc: "செயற்கைக்கோள் தரவு அடுத்த 48 மணி நேரத்தில் மழை சாத்தியம் குறிக்கிறது. உணர்திறன் பயிர்களை மூடுங்கள்.",
    setReminder: "நினைவூட்டல் அமை",
    marketplace: "வேளாண் சந்தை", marketDesc: "🤝 AI-சரிபார்க்கப்பட்ட தரம் · கூட்டு வாங்குதல் · நேரடி வயலிலிருந்து",
    cartLabel: "கார்ட்", addCart: "கார்ட்டில் சேர் 🛒", available: "கிடைக்கும்", groupBuy: "கூட்டு வாங்குதல்",
    filterAll: "அனைத்தும்", filterVeg: "காய்கறிகள்", filterFruit: "பழங்கள்", filterGrain: "தானியங்கள்", filterLeafy: "கீரைகள்",
    traceTitle: "கண்காணிப்பு ஸ்கேனர்", traceDesc: "தொகுப்பு ID உள்ளிடுக அல்லது QR ஸ்கேன் செய்க",
    farmToFork: "🔍 வயல்-முதல்-தட்டு வரை", tracePlaceholder: "தொகுப்பு ID உள்ளிடுக...",
    traceBtn: "🔍 கண்காணி", traceHint: "முயற்சி: KS-A4F2C8", queryChain: "பிளாக்செயின் பதிவேடு வினவலாகிறது...",
    batchId: "தொகுப்பு ID", aiCertified: "AI சான்றளிக்கப்பட்டது", journeyTitle: "பயண காலவரிசை",
    product: "🥭 பொருள்", farmer: "👨‍🌾 விவசாயி", origin: "📍 தோற்றம்", blockStatus: "🔐 நிலை",
    blockVerified: "பிளாக்செயின் சரிபார்க்கப்பட்டது ✓",
    community: "விவசாயி சமூகம்", communityDesc: "உங்கள் மொழியில் கேளுங்கள் — AI உடனே பதிலளிக்கும்",
    geminiPowered: "💬 Gemini AI இயக்கப்படுகிறது", askPlaceholder: "எதையும் கேளுங்கள்...",
    quickQ: ["🌱 கோதுமை விதைக்க சிறந்த நேரம்?", "💧 இன்று எவ்வளவு நீர்ப்பாசனம்?", "💰 இன்றைய மண்டி விலை?", "🐛 பூச்சி தாக்குதல் தடுக்க?"],
    auditTitle: "பண்ணை தணிக்கை மையம்", auditDesc: "இணக்க சோதனை மற்றும் பிளாக்செயின் தடயம்",
    blockchainBacked: "📋 பிளாக்செயின்-ஆதரவு", exportReport: "📥 அறிக்கை ஏற்றுமதி",
    auditSummary: ["மொத்த தணிக்கை", "தேர்ச்சி", "எச்சரிக்கை", "தோல்வி"],
    auditChecklist: "தணிக்கை சரிபார்ப்பு பட்டியல்", blockHash: "🔐 பிளாக்செயின் ஹாஷ்",
    immutable: "மாற்ற முடியாத · சேதப்படுத்த முடியாத", downloadPdf: "📄 PDF பதிவிறக்கம்", shareCert: "🔗 சான்றிதழ் பகிர்",
    auditDetail: "தணிக்கை விவரங்கள்",
    newsTitle: "வேளாண் செய்திகள் & சந்தை", newsLive: "நேரடி புதுப்பிப்புகள்", newsFeedTab: "📰 செய்திகள்", mandiTab: "📊 மண்டி விலை",
    mandiLive: "மண்டி நேரடி", updatedNow: "இப்போது புதுப்பிக்கப்பட்டது", trending: "🔥 டிரெண்டிங்",
    weatherToday: "இன்று · தார்வாட்", farmingTip: "விவசாய ஆலோசனை:", farmingTipText: "தெளிப்புக்கு நல்ல நாள் — குறைந்த ஈரப்பதம் பூச்சிக்கொல்லி ஆவியாதலை குறைக்கிறது.",
    mandiNote: "மண்டி விலை ஒவ்வொரு", mandiMin: "15 நிமிடம்", mandiVia: "AGMARKNET மூலம் · தரவு",
    logout: "வெளியேறு", welcome: "மீண்டும் வரவேற்கிறோம்,", greeting: "நல்ல வேளாண் நாள்! 🌾",
    selectLang: "உங்கள் மொழியைத் தேர்வு செய்க", selectLangDesc: "KisanSetu உங்கள் மொழியில் பேசுகிறது.",
    continue: "தொடரவும் →", loginTitle: "KisanSetu க்கு வரவேற்கிறோம்", loginDesc: "இந்தியாவின் அதிஸ்மார்ட் வேளாண் தளம்",
    phone: "மொபைல் எண்", otp: "OTP", sendOTP: "OTP அனுப்பு", login: "உள்நுழை", orDemo: "அல்லது டெமோ பயன்படுத்துக",
    rememberMe: "இந்த கணக்கை நினைவில் வை", rememberDays: "30 நாட்களுக்கு",
    switchLang: "மொழி மாற்று", emailAddr: "மின்னஞ்சல் முகவரி", password: "கடவுச்சொல்", forgotPass: "கடவுச்சொல் மறந்தீர்களா?",
    noAccount: "கணக்கு இல்லையா?", registerFree: "இலவச பதிவு", googleConnect: "Google உடன் இணைக்கிறது...",
    googleDesc: "Google கணக்கில் உடனடியாக உள்நுழைய மேலே Google தாவலை கிளிக் செய்யுங்கள்",
    continueGoogle: "🇬 Google மூலம் தொடர்", resendOTP: "OTP மீண்டும் அனுப்பு", signIn: "உள்நுழை →", quickDemo: "⚡ விரைவு டெமோ",
    explore: "ஆராய் →", copyright: "© 2026 KisanSetu Technologies · 🇮🇳 இந்தியாவில் தயாரிக்கப்பட்டது",
    stack: "Stack: React · FastAPI · Gemini AI · Satellite APIs",
    footerDesc: "தொழில்நுட்பம், வெளிப்படைத்தன்மை மற்றும் நியாயமான சந்தைகளுடன் இந்திய விவசாயிகளை இணைக்கிறோம்.",
    footerPlatform: "தளம்", footerCompany: "நிறுவனம்", footerSupport: "ஆதரவு",
  },

  తెలుగు: {
    tagline: "భారతదేశ వ్యవసాయ-టెక్ విప్లవం", hero: ["పొలాలు కలిసే చోట", "భవిష్యత్తు సాంకేతికత"],
    heroDesc: "సెన్సార్ లేని ఖచ్చితమైన వ్యవసాయం, AI పంట నిర్ధారణ, బ్లాక్‌చెయిన్ నాణ్యత — 14 కోట్ల+ రైతులకు శక్తి.",
    nav: ["హోమ్", "AI లాబ్", "డాష్‌బోర్డ్", "మార్కెట్", "ట్రేస్", "కమ్యూనిటీ", "ఆడిట్", "వార్తలు"],
    scanCrop: "🔬 పంట స్కాన్", sellHarvest: "🛒 పంట అమ్ము", viewDash: "📊 డాష్‌బోర్డ్",
    features: "ఒక వేదిక, అనంత పరిష్కారాలు", featuresub: "భారత వ్యవసాయ భవిష్యత్తుకు",
    stats: ["రైతులు నమోదు", "GMV లావాదేవీ", "AI ఖచ్చితత్వం", "జాతీయ కవరేజ్"],
    featCards: [
      { title: "వర్చువల్ మట్టి సెన్సార్", desc: "శాటిలైట్ NDVI + 10 సంవత్సరాల వాతావరణ డేటా హార్డ్‌వేర్ లేకుండా మట్టి తేమ అంచనా వేస్తుంది." },
      { title: "AI పంట రోగనిర్ధారణ", desc: "ఆకు ఫోటో అప్‌లోడ్ చేయండి, Gemini AI సెకన్లలో రోగం గుర్తించి సమీప సరఫరాదారుని కలుపుతుంది." },
      { title: "గ్రూప్-బై మార్కెట్", desc: "సమీప రైతులను బల్క్ డీల్స్‌కు స్వయంచాలకంగా సమూహపరుస్తుంది." },
      { title: "బ్లాక్‌చెయిన్ నాణ్యత లాక్", desc: "AI మీ ఉత్పత్తికి గ్రేడ్ ఇస్తుంది. ఆ గ్రేడ్ డిజిటల్ సర్టిఫికెట్‌లో క్రిప్టోగ్రాఫికల్‌గా లాక్ చేయబడుతుంది." },
      { title: "వ్యవసాయ ఆడిట్ కేంద్రం", desc: "నిజ-సమయ సమ్మతి ట్రాకింగ్, నాణ్యత ఆడిట్ చరిత్ర మరియు బ్లాక్‌చెయిన్ ట్రెయిల్." },
      { title: "AI కమ్యూనిటీ", desc: "తెలుగు, హిందీ, తమిళం, కన్నడ, మరాఠీలో అడగండి. Gemini మీ భాషలో 24/7 సమాధానమిస్తుంది." },
    ],
    ailab: "AI రోగనిర్ధారణ ల్యాబ్", ailabDesc: "ఫోటో అప్‌లోడ్ → AI వ్యాధి గుర్తించు → 3 సెకన్లలో పరిష్కారం",
    poweredBy: "🔬 Gemini AI ద్వారా నడుపబడుతోంది", dropPhoto: "ఇక్కడ పంట ఫోటో వేయండి",
    dropSub: "JPG, PNG, WEBP మద్దతు — గరిష్టం 10MB", choosePhoto: "ఫోటో ఎంచుకోండి",
    analyzeText: "Gemini AI మీ పంటను విశ్లేషిస్తోంది...", spectral: "% — బహు-వర్ణపటం విశ్లేషణ...",
    detected: "గుర్తించిన వ్యాధి", aiConfidence: "AI విశ్వాసం", severity: "తీవ్రత",
    cure: "సిఫారసు చికిత్స", cost: "అంచనా ఖర్చు", buyBtn: "కొనండి", scanAnother: "← మరొకటి స్కాన్",
    aiGrade: "AI నాణ్యత గ్రేడ్", blockchainGen: "బ్లాక్‌చెయిన్ సర్టిఫికెట్ రూపొందించబడింది", viewCert: "సర్టిఫికెట్ చూడండి →",
    dashboard: "ఖచ్చితమైన డాష్‌బోర్డ్", dashDesc: "🛰️ ఉపగ్రహం + వాతావరణ API",
    liveLabel: "LIVE — ధార్వాడ్, కర్ణాటక", soilMoist: "మట్టి తేమ (వర్చువల్)",
    nitrogenLabel: "నైట్రోజన్ స్థాయి", ndviLabel: "NDVI పచ్చదనం", waterTime: "నీటిపారుదల సరైన సమయం",
    irrigWarn: "⚠️ నీటిపారుదల సిఫారసు", irrigOk: "✅ అనువైన పరిధి",
    nitrogenWarn: "⚠️ ఎరువు వేయండి", nitrogenOk: "✅ తగినంత",
    ndviSub: "📡 Sentinel-2 ఉపగ్రహ డేటా", waterSub: "🌤️ తక్కువ ఆవిరి కిటికీ",
    soilGauge: "💧 వర్చువల్ మట్టి తేమ", weatherTitle: "🌤️ నేటి వాతావరణ అంచనా",
    startIrrig: "▶️ స్మార్ట్ నీటిపారుదల ప్రారంభించు", stopIrrig: "⏹ నీటిపారుదల ఆపు",
    alertTitle: "స్మార్ట్ అలెర్ట్: మంచు అంచనా",
    alertDesc: "ఉపగ్రహ థర్మల్ డేటా తదుపరి 48 గంటలలో మంచు సూచిస్తోంది. సున్నిత పంటలను కప్పండి.",
    setReminder: "రిమైండర్ సెట్ చేయండి",
    marketplace: "వ్యవసాయ మార్కెట్", marketDesc: "🤝 AI-ధృవీకరించిన నాణ్యత · గ్రూప్ బై · నేరుగా పొలం నుండి",
    cartLabel: "కార్ట్", addCart: "కార్ట్‌కు జోడించండి 🛒", available: "అందుబాటులో", groupBuy: "గ్రూప్ కొనుగోలు",
    filterAll: "అన్నీ", filterVeg: "కూరగాయలు", filterFruit: "పండ్లు", filterGrain: "ధాన్యాలు", filterLeafy: "ఆకుకూరలు",
    traceTitle: "ట్రేసెబిలిటీ స్కానర్", traceDesc: "బ్యాచ్ ID నమోదు చేయండి లేదా QR స్కాన్ చేయండి",
    farmToFork: "🔍 పొలం-నుండి-గిన్నె వరకు", tracePlaceholder: "బ్యాచ్ ID నమోదు చేయండి...",
    traceBtn: "🔍 ట్రేస్", traceHint: "ప్రయత్నించండి: KS-A4F2C8", queryChain: "బ్లాక్‌చెయిన్ లెడ్జర్ ప్రశ్నిస్తోంది...",
    batchId: "బ్యాచ్ ID", aiCertified: "AI ధృవీకరించబడింది", journeyTitle: "ప్రయాణ కాలపట్టిక",
    product: "🥭 ఉత్పత్తి", farmer: "👨‍🌾 రైతు", origin: "📍 మూలం", blockStatus: "🔐 స్థితి",
    blockVerified: "బ్లాక్‌చెయిన్ ధృవీకరించబడింది ✓",
    community: "రైతు కమ్యూనిటీ", communityDesc: "మీ భాషలో అడగండి — AI వెంటనే సమాధానమిస్తుంది",
    geminiPowered: "💬 Gemini AI నడుపబడుతోంది", askPlaceholder: "ఏదైనా అడగండి...",
    quickQ: ["🌱 గోధుమ విత్తడానికి సరైన సమయం?", "💧 నేడు ఎంత నీటిపారుదల?", "💰 నేటి మండీ ధరలు?", "🐛 పురుగు దాడి నివారణ?"],
    auditTitle: "వ్యవసాయ ఆడిట్ కేంద్రం", auditDesc: "సమ్మతి తనిఖీలు మరియు బ్లాక్‌చెయిన్ ట్రెయిల్",
    blockchainBacked: "📋 బ్లాక్‌చెయిన్-మద్దతు", exportReport: "📥 నివేదిక ఎగుమతి",
    auditSummary: ["మొత్తం ఆడిట్లు", "ఉత్తీర్ణమైనవి", "హెచ్చరికలు", "విఫలమైనవి"],
    auditChecklist: "ఆడిట్ చెక్‌లిస్ట్", blockHash: "🔐 బ్లాక్‌చెయిన్ హ్యాష్",
    immutable: "మార్పులేని · తిరిగివ్రాయలేని", downloadPdf: "📄 PDF డౌన్‌లోడ్", shareCert: "🔗 సర్టిఫికెట్ షేర్",
    auditDetail: "ఆడిట్ వివరాలు",
    newsTitle: "వ్యవసాయ వార్తలు & మార్కెట్", newsLive: "లైవ్ అప్‌డేట్లు", newsFeedTab: "📰 వార్తలు", mandiTab: "📊 మండీ ధరలు",
    mandiLive: "మండీ లైవ్", updatedNow: "ఇప్పుడే అప్‌డేట్", trending: "🔥 ట్రెండింగ్",
    weatherToday: "నేడు · ధార్వాడ్", farmingTip: "వ్యవసాయ చిట్కా:", farmingTipText: "స్ప్రే చేయడానికి మంచి రోజు — తక్కువ తేమ పురుగుమందు ఆవిరిని తగ్గిస్తుంది.",
    mandiNote: "మండీ ధరలు ప్రతి", mandiMin: "15 నిమిషాలు", mandiVia: "AGMARKNET ద్వారా · డేటా",
    logout: "లాగ్‌అవుట్", welcome: "తిరిగి స్వాగతం,", greeting: "శుభ వ్యవసాయ దినం! 🌾",
    selectLang: "మీ భాష ఎంచుకోండి", selectLangDesc: "KisanSetu మీ భాషలో మాట్లాడుతుంది.",
    continue: "కొనసాగించు →", loginTitle: "KisanSetu కి స్వాగతం", loginDesc: "భారత అత్యంత తెలివైన వ్యవసాయ వేదిక",
    phone: "మొబైల్ నంబర్", otp: "OTP", sendOTP: "OTP పంపు", login: "లాగిన్", orDemo: "లేదా డెమో ఉపయోగించండి",
    rememberMe: "ఈ ఖాతాను గుర్తుంచుకో", rememberDays: "30 రోజులు",
    switchLang: "భాష మార్చు", emailAddr: "ఇమెయిల్ చిరునామా", password: "పాస్‌వర్డ్", forgotPass: "పాస్‌వర్డ్ మర్చిపోయారా?",
    noAccount: "ఖాతా లేదా?", registerFree: "ఉచిత నమోదు", googleConnect: "Googleకి కనెక్ట్ అవుతోంది...",
    googleDesc: "Google ఖాతాతో వెంటనే సైన్ ఇన్ చేయడానికి పైన Google ట్యాబ్ క్లిక్ చేయండి",
    continueGoogle: "🇬 Google తో కొనసాగు", resendOTP: "OTP మళ్లీ పంపు", signIn: "సైన్ ఇన్ →", quickDemo: "⚡ త్వరిత డెమో",
    explore: "అన్వేషించు →", copyright: "© 2026 KisanSetu Technologies · 🇮🇳 భారతదేశంలో నిర్మించబడింది",
    stack: "Stack: React · FastAPI · Gemini AI · Satellite APIs",
    footerDesc: "సాంకేతికత, పారదర్శకత మరియు న్యాయమైన మార్కెట్లతో భారత రైతులను అనుసంధానించడం.",
    footerPlatform: "వేదిక", footerCompany: "కంపెనీ", footerSupport: "మద్దతు",
  },

  मराठी: {
    tagline: "भारताची कृषी-तंत्रज्ञान क्रांती", hero: ["जिथे शेत भेटते", "भविष्याच्या तंत्रज्ञानाशी"],
    heroDesc: "सेन्सरविना अचूक शेती, AI पीक निदान, ब्लॉकचेन-सत्यापित गुणवत्ता — 14 कोटी+ शेतकऱ्यांना सक्षम करणे.",
    nav: ["होम", "AI लॅब", "डॅशबोर्ड", "बाजार", "ट्रेस", "समुदाय", "ऑडिट", "बातम्या"],
    scanCrop: "🔬 पीक स्कॅन करा", sellHarvest: "🛒 उत्पादन विका", viewDash: "📊 डॅशबोर्ड पहा",
    features: "एक व्यासपीठ, अनंत उपाय", featuresub: "भारताच्या शेती भविष्यासाठी",
    stats: ["शेतकरी नोंदणीकृत", "GMV व्यवहार", "AI अचूकता", "राष्ट्रव्यापी कव्हरेज"],
    featCards: [
      { title: "व्हर्च्युअल माती सेन्सर", desc: "सॅटेलाइट NDVI + 10 वर्षांचा हवामान डेटा कोणत्याही हार्डवेअरशिवाय मातीतील ओलावा अंदाजतो." },
      { title: "AI पीक निदान", desc: "पानाचा फोटो अपलोड करा, Gemini AI सेकंदात रोग ओळखतो आणि जवळच्या उपचार पुरवठादाराशी जोडतो." },
      { title: "गट-खरेदी बाजार", desc: "जवळच्या शेतकऱ्यांना बल्क सौद्यांसाठी आपोआप गट बनवतो." },
      { title: "ब्लॉकचेन गुणवत्ता लॉक", desc: "AI तुमच्या उत्पादनाला ग्रेड देतो. तो ग्रेड डिजिटल प्रमाणपत्रात क्रिप्टोग्राफिकली लॉक होतो." },
      { title: "शेत ऑडिट केंद्र", desc: "रिअल-टाइम अनुपालन ट्रॅकिंग, गुणवत्ता ऑडिट इतिहास आणि ब्लॉकचेन ट्रेल." },
      { title: "AI समुदाय", desc: "मराठी, हिंदी, तमिळ, तेलुगू, कन्नडमध्ये प्रश्न विचारा. Gemini तुमच्या भाषेत 24/7 उत्तर देतो." },
    ],
    ailab: "AI निदान प्रयोगशाळा", ailabDesc: "फोटो अपलोड करा → AI रोग ओळखा → 3 सेकंदात उपाय मिळवा",
    poweredBy: "🔬 Gemini AI द्वारे चालित", dropPhoto: "इथे पीक फोटो टाका",
    dropSub: "JPG, PNG, WEBP समर्थित — जास्तीत जास्त 10MB", choosePhoto: "फोटो निवडा",
    analyzeText: "Gemini AI तुमच्या पिकाचे विश्लेषण करत आहे...", spectral: "% — बहु-स्पेक्ट्रल विश्लेषण...",
    detected: "ओळखलेला रोग", aiConfidence: "AI विश्वास", severity: "तीव्रता",
    cure: "शिफारस केलेला उपचार", cost: "अंदाजे खर्च", buyBtn: "खरेदी करा", scanAnother: "← दुसरे स्कॅन करा",
    aiGrade: "AI गुणवत्ता ग्रेड", blockchainGen: "ब्लॉकचेन प्रमाणपत्र तयार झाले", viewCert: "प्रमाणपत्र पाहा →",
    dashboard: "अचूक डॅशबोर्ड", dashDesc: "🛰️ उपग्रह + हवामान API",
    liveLabel: "LIVE — धारवाड, कर्नाटक", soilMoist: "मातीतील ओलावा (व्हर्च्युअल)",
    nitrogenLabel: "नायट्रोजन पातळी", ndviLabel: "NDVI हिरवळ निर्देशांक", waterTime: "सिंचनाची उत्तम वेळ",
    irrigWarn: "⚠️ सिंचन शिफारस", irrigOk: "✅ आदर्श पातळी",
    nitrogenWarn: "⚠️ खत द्या", nitrogenOk: "✅ पुरेसे",
    ndviSub: "📡 Sentinel-2 उपग्रह डेटा", waterSub: "🌤️ कमी बाष्पीभवनाची वेळ",
    soilGauge: "💧 व्हर्च्युअल माती ओलावा", weatherTitle: "🌤️ आजचा हवामान अंदाज",
    startIrrig: "▶️ स्मार्ट सिंचन सुरू करा", stopIrrig: "⏹ सिंचन थांबवा",
    alertTitle: "स्मार्ट अलर्ट: हलका दव अपेक्षित",
    alertDesc: "सॅटेलाइट थर्मल डेटा पुढील 48 तासांत दव दर्शवतो. संवेदनशील पिकांना झाकून ठेवा.",
    setReminder: "रिमाइंडर सेट करा",
    marketplace: "कृषी बाजार", marketDesc: "🤝 AI-सत्यापित गुणवत्ता · गट-खरेदी · थेट शेतातून",
    cartLabel: "कार्ट", addCart: "कार्टमध्ये जोडा 🛒", available: "उपलब्ध", groupBuy: "गट खरेदी",
    filterAll: "सर्व", filterVeg: "भाज्या", filterFruit: "फळे", filterGrain: "धान्य", filterLeafy: "पालेभाज्या",
    traceTitle: "ट्रेसेबिलिटी स्कॅनर", traceDesc: "बॅच आयडी प्रविष्ट करा किंवा QR स्कॅन करा",
    farmToFork: "🔍 शेत-ते-ताट पारदर्शकता", tracePlaceholder: "बॅच ID प्रविष्ट करा...",
    traceBtn: "🔍 ट्रेस", traceHint: "प्रयत्न करा: KS-A4F2C8", queryChain: "ब्लॉकचेन लेजर क्वेरी होत आहे...",
    batchId: "बॅच ID", aiCertified: "AI प्रमाणित", journeyTitle: "प्रवास टाइमलाइन",
    product: "🥭 उत्पादन", farmer: "👨‍🌾 शेतकरी", origin: "📍 मूळ", blockStatus: "🔐 स्थिती",
    blockVerified: "ब्लॉकचेन सत्यापित ✓",
    community: "शेतकरी समुदाय", communityDesc: "तुमच्या भाषेत प्रश्न विचारा — AI लगेच उत्तर देईल",
    geminiPowered: "💬 Gemini AI चालित", askPlaceholder: "काहीही विचारा...",
    quickQ: ["🌱 गव्हू पेरण्याची सर्वोत्तम वेळ?", "💧 आज किती सिंचन करावे?", "💰 आजचे मंडई भाव?", "🐛 कीड प्रतिबंध कसा करावा?"],
    auditTitle: "शेत ऑडिट केंद्र", auditDesc: "अनुपालन तपासणी आणि ब्लॉकचेन ट्रेल",
    blockchainBacked: "📋 ब्लॉकचेन-समर्थित", exportReport: "📥 अहवाल निर्यात करा",
    auditSummary: ["एकूण ऑडिट", "उत्तीर्ण", "इशारे", "अनुत्तीर्ण"],
    auditChecklist: "ऑडिट चेकलिस्ट", blockHash: "🔐 ब्लॉकचेन हॅश",
    immutable: "अपरिवर्तनीय · छेडछाड-प्रतिरोधी", downloadPdf: "📄 PDF डाउनलोड करा", shareCert: "🔗 प्रमाणपत्र शेअर करा",
    auditDetail: "ऑडिट तपशील",
    newsTitle: "कृषी बातम्या आणि बाजार", newsLive: "थेट अपडेट्स", newsFeedTab: "📰 बातम्या", mandiTab: "📊 मंडई भाव",
    mandiLive: "मंडई थेट", updatedNow: "आत्ता अपडेट", trending: "🔥 ट्रेंडिंग",
    weatherToday: "आज · धारवाड", farmingTip: "शेती टिप:", farmingTipText: "फवारणीसाठी चांगला दिवस — कमी आर्द्रता कीटकनाशकाचे बाष्पीभवन कमी करते.",
    mandiNote: "मंडई भाव दर", mandiMin: "15 मिनिटे", mandiVia: "AGMARKNET द्वारे · डेटा",
    logout: "लॉगआउट", welcome: "परत आपले स्वागत आहे,", greeting: "शेतीचा छान दिवस! 🌾",
    selectLang: "तुमची भाषा निवडा", selectLangDesc: "KisanSetu तुमच्या भाषेत बोलतो.",
    continue: "पुढे जा →", loginTitle: "KisanSetu मध्ये आपले स्वागत", loginDesc: "भारताचे सर्वात स्मार्ट कृषी व्यासपीठ",
    phone: "मोबाइल नंबर", otp: "OTP", sendOTP: "OTP पाठवा", login: "लॉगिन", orDemo: "किंवा डेमो वापरा",
    rememberMe: "हे खाते लक्षात ठेवा", rememberDays: "30 दिवसांसाठी",
    switchLang: "भाषा बदला", emailAddr: "ईमेल पत्ता", password: "पासवर्ड", forgotPass: "पासवर्ड विसरलात?",
    noAccount: "खाते नाही?", registerFree: "विनामूल्य नोंदणी", googleConnect: "Google शी जोडत आहे...",
    googleDesc: "Google खात्याने त्वरित साइन इन करण्यासाठी वरील Google टॅबवर क्लिक करा",
    continueGoogle: "🇬 Google सह सुरू ठेवा", resendOTP: "OTP पुन्हा पाठवा", signIn: "साइन इन →", quickDemo: "⚡ त्वरित डेमो",
    explore: "एक्सप्लोर करा →", copyright: "© 2026 KisanSetu Technologies · 🇮🇳 भारतात बनवले",
    stack: "Stack: React · FastAPI · Gemini AI · Satellite APIs",
    footerDesc: "तंत्रज्ञान, पारदर्शकता आणि न्याय्य बाजारांसह भारताच्या शेतकऱ्यांना जोडणे.",
    footerPlatform: "व्यासपीठ", footerCompany: "कंपनी", footerSupport: "समर्थन",
  },
};

const LANG_LIST = [
  { key: "English", flag: "🇬🇧", native: "English" },
  { key: "हिंदी", flag: "🇮🇳", native: "हिंदी" },
  { key: "ಕನ್ನಡ", flag: "🌿", native: "ಕನ್ನಡ" },
  { key: "தமிழ்", flag: "🌺", native: "தமிழ்" },
  { key: "తెలుగు", flag: "🌻", native: "తెలుగు" },
  { key: "मराठी", flag: "🎋", native: "मराठी" },
];

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;0,900;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0E0A1A; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #160E2A; }
  ::-webkit-scrollbar-thumb { background: ${C.saffron}55; border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes floatAnim {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-14px); }
  }
  @keyframes floatX {
    0%, 100% { transform: translateX(0) rotate(0deg); }
    33% { transform: translateX(18px) rotate(5deg); }
    66% { transform: translateX(-10px) rotate(-3deg); }
  }
  @keyframes shimmer {
    0% { background-position: -300% center; }
    100% { background-position: 300% center; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes spinSlow { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  @keyframes pulseRing {
    0% { transform: scale(0.85); opacity: 0.8; }
    100% { transform: scale(2.2); opacity: 0; }
  }
  @keyframes popIn {
    0% { transform: scale(0.7); opacity: 0; }
    70% { transform: scale(1.05); opacity: 1; }
    100% { transform: scale(1); }
  }
  @keyframes driftUp {
    0% { transform: translateY(110vh) rotate(0deg); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 0.6; }
    100% { transform: translateY(-20vh) rotate(360deg); opacity: 0; }
  }
  @keyframes orbitalSpin {
    from { transform: rotate(0deg) translateX(130px) rotate(0deg); }
    to   { transform: rotate(360deg) translateX(130px) rotate(-360deg); }
  }
  @keyframes bgPan {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes gridSlide {
    from { transform: translateY(0); }
    to { transform: translateY(60px); }
  }
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 20px ${C.saffron}30, 0 0 60px ${C.saffron}10; }
    50% { box-shadow: 0 0 40px ${C.saffron}60, 0 0 100px ${C.saffron}25; }
  }
`;

// ─── UTILS ────────────────────────────────────────────────────────────────────
function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const btn = (bg, color = "#fff", extra = {}) => ({
  background: bg, color, border: "none", cursor: "pointer",
  fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
  borderRadius: 14, transition: "all 0.25s", ...extra,
});

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
const DRIFT_ITEMS = ["🌾","🌿","🍅","🥭","🌱","🌻","🌽","🍃","🫚","🥕","🌰","🍈"];

function LoginPage({ onLogin, lang }) {
  const t = T[lang] || T.English;
  const [method, setMethod] = useState("mobile"); // mobile | email | google
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const driftItems = Array.from({ length: 18 }, (_, i) => ({
    emoji: DRIFT_ITEMS[i % DRIFT_ITEMS.length],
    left: Math.random() * 95,
    size: Math.random() * 24 + 18,
    dur: Math.random() * 12 + 14,
    delay: Math.random() * 10,
    blur: Math.random() > 0.5 ? "blur(1px)" : "none",
  }));

  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.06)", border: `1px solid ${C.border}`, borderRadius: 14, padding: "15px 18px", color: "#fff", fontSize: 15, fontFamily: "'DM Sans', sans-serif", outline: "none", transition: "border 0.2s" };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "'DM Sans', sans-serif", position: "relative", overflow: "hidden" }}>

      {/* ── LEFT PANEL (Visual) ── */}
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", background: `linear-gradient(145deg, #0E0A1A 0%, #1A0E2E 40%, #0E1A12 100%)` }}>

        {/* Animated gradient mesh */}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 70% at 30% 20%, ${C.saffron}22 0%, transparent 55%), radial-gradient(ellipse 60% 60% at 70% 70%, ${C.indigo}20 0%, transparent 55%), radial-gradient(ellipse 50% 50% at 50% 50%, ${C.teal}12 0%, transparent 60%)`, animation: "bgPan 12s ease infinite", backgroundSize: "200% 200%" }} />

        {/* Subtle grid overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`, backgroundSize: "50px 50px", animation: "gridSlide 8s linear infinite", opacity: 0.5 }} />

        {/* Drifting emojis */}
        {driftItems.map((d, i) => (
          <div key={i} style={{ position: "absolute", left: `${d.left}%`, bottom: "-10%", fontSize: d.size, opacity: 0.18, animation: `driftUp ${d.dur}s ${d.delay}s linear infinite`, filter: d.blur, pointerEvents: "none" }}>{d.emoji}</div>
        ))}

        {/* Orbital ring */}
        <div style={{ position: "relative", width: 280, height: 280, marginBottom: 40 }}>
          {/* Rings */}
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `1px solid ${C.saffron}25`, animation: "spinSlow 20s linear infinite" }} />
          <div style={{ position: "absolute", inset: 20, borderRadius: "50%", border: `1px solid ${C.indigo}20`, animation: "spinSlow 14s linear infinite reverse" }} />
          {/* Center glow */}
          <div style={{ position: "absolute", inset: 60, borderRadius: "50%", background: `radial-gradient(circle, ${C.saffron}30 0%, ${C.terracotta}15 50%, transparent 75%)`, animation: "glowPulse 3s ease-in-out infinite" }} />
          {/* Center icon */}
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 100, height: 100, borderRadius: 28, background: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, boxShadow: `0 20px 60px ${C.saffron}50`, animation: "floatAnim 4s ease-in-out infinite" }}>🌿</div>
          </div>
          {/* Orbital satellites */}
          {[["🌱", 0, C.teal], ["💧", 90, C.indigo], ["☀️", 180, C.saffron], ["🤖", 270, C.terracotta]].map(([em, deg, col], i) => (
            <div key={i} style={{ position: "absolute", inset: 0, animation: `orbitalSpin ${18 + i * 3}s linear infinite${i % 2 === 0 ? "" : " reverse"}`, transformOrigin: "center center" }}>
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translateX(-50%) translateY(-50%) translateX(${130}px)`, width: 44, height: 44, borderRadius: "50%", background: `${col}20`, border: `1.5px solid ${col}60`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, backdropFilter: "blur(4px)" }}>{em}</div>
            </div>
          ))}
          {/* Pulse rings */}
          <div style={{ position: "absolute", inset: 60, borderRadius: "50%", border: `2px solid ${C.saffron}50`, animation: "pulseRing 3s ease-out infinite" }} />
          <div style={{ position: "absolute", inset: 60, borderRadius: "50%", border: `2px solid ${C.saffron}30`, animation: "pulseRing 3s 1s ease-out infinite" }} />
        </div>

        {/* Text content */}
        <div style={{ position: "relative", textAlign: "center", maxWidth: 380, padding: "0 32px" }}>
          <h2 style={{ fontSize: 32, fontFamily: "'Playfair Display', serif", fontWeight: 900, color: "#fff", marginBottom: 12, lineHeight: 1.2 }}>
            Smart Farming<br/>
            <span style={{ background: `linear-gradient(90deg, ${C.saffron}, ${C.terracottaLight}, ${C.gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200%", animation: "shimmer 4s linear infinite" }}>Starts Here</span>
          </h2>
          <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.65, marginBottom: 32 }}>AI diagnostics · Blockchain certification · 6 regional languages · 2.3M+ farmers</p>

          {/* Feature pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
            {["🛰️ Satellite Data", "🔬 AI Lab", "🔐 Blockchain", "💬 Multilingual"].map(label => (
              <span key={label} style={{ background: "rgba(255,255,255,0.07)", border: `1px solid ${C.border}`, borderRadius: 50, padding: "6px 14px", fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{label}</span>
            ))}
          </div>
        </div>

        {/* Bottom stats bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.35)", backdropFilter: "blur(10px)", borderTop: `1px solid ${C.border}`, padding: "14px 24px", display: "flex", justifyContent: "space-around" }}>
          {[["2.3M+", "Farmers"], ["94%", "AI Accuracy"], ["18", "States"], ["6", "Languages"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: C.saffron, fontFamily: "'Playfair Display', serif" }}>{v}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT PANEL (Form) ── */}
      <div style={{ width: 480, background: C.bgCard, display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 44px", position: "relative", overflowY: "auto" }}>
        {/* Top-right glow */}
        <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: `${C.saffron}08`, filter: "blur(40px)", pointerEvents: "none" }} />

        <div style={{ animation: "fadeUp 0.6s ease" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: `0 6px 20px ${C.saffron}45` }}>🌿</div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 22, color: "#fff" }}>Kisan<span style={{ color: C.saffron }}>Setu</span></span>
          </div>

          <h2 style={{ fontSize: 26, fontFamily: "'Playfair Display', serif", fontWeight: 800, color: "#fff", marginBottom: 6 }}>Welcome back 👋</h2>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 28 }}>Sign in to your farming dashboard</p>

          {/* Method Tabs */}
          <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: 4, marginBottom: 26, gap: 4 }}>
            {[["mobile", "📱 Mobile OTP"], ["email", "✉️ Email"], ["google", "🇬 Google"]].map(([key, label]) => (
              <button key={key} onClick={() => { setMethod(key); setOtpSent(false); if (key === "google") { setGoogleLoading(true); setTimeout(() => { setGoogleLoading(false); onLogin(); }, 2000); } }}
                style={{ ...btn(method === key ? `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` : "transparent"), flex: 1, padding: "10px 8px", fontSize: 12, borderRadius: 10, boxShadow: method === key ? `0 4px 15px ${C.saffron}35` : "none" }}>
                {label}
              </button>
            ))}
          </div>

          {/* ── Google ── */}
          {method === "google" && (
            <div style={{ textAlign: "center", padding: "32px 0" }}>
              {googleLoading ? (
                <div>
                  <div style={{ fontSize: 44, animation: "spin 1s linear infinite", display: "inline-block" }}>⚙️</div>
                  <p style={{ color: C.muted, marginTop: 14 }}>Connecting to Google...</p>
                </div>
              ) : (
                <div>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 20px" }}>🇬</div>
                  <p style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>Click the Google tab above to sign in instantly with your Google account</p>
                  <button onClick={() => { setGoogleLoading(true); setTimeout(() => { setGoogleLoading(false); onLogin(); }, 2000); }} style={{ ...btn(`linear-gradient(135deg, #4285F4, #1a73e8)`), width: "100%", padding: "15px", fontSize: 15, boxShadow: "0 8px 25px rgba(66,133,244,0.4)" }}>
                    🇬 Continue with Google
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── Mobile OTP ── */}
          {method === "mobile" && (
            <div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 11, color: C.muted, letterSpacing: 1.2, textTransform: "uppercase", display: "block", marginBottom: 8 }}>{t.phone}</label>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${C.border}`, borderRadius: 12, padding: "15px 14px", color: "#fff", fontSize: 14, minWidth: 68, textAlign: "center", flexShrink: 0 }}>🇮🇳 +91</div>
                  <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="98XXXXXXXX" style={{ ...inputStyle, borderRadius: 12 }} />
                </div>
              </div>

              {!otpSent ? (
                <button onClick={() => setOtpSent(true)} style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), width: "100%", padding: "16px", fontSize: 15, boxShadow: `0 10px 30px ${C.saffron}40`, animation: "glowPulse 3s ease-in-out infinite" }}>{t.sendOTP}</button>
              ) : (
                <div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 11, color: C.muted, letterSpacing: 1.2, textTransform: "uppercase", display: "block", marginBottom: 8 }}>{t.otp} — Sent to +91 {phone || "XXXXXXXXXX"}</label>
                    <input value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="• • • • • •" style={{ ...inputStyle, fontSize: 22, letterSpacing: 10, textAlign: "center", border: `1px solid ${C.saffron}66`, borderRadius: 12 }} maxLength={6} />
                  </div>
                  <button onClick={onLogin} style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), width: "100%", padding: "16px", fontSize: 15, boxShadow: `0 10px 30px ${C.saffron}40` }}>{t.login} →</button>
                  <div style={{ textAlign: "center", marginTop: 12 }}>
                    <span onClick={() => setOtpSent(false)} style={{ color: C.saffron, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Resend OTP</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Email + Password ── */}
          {method === "email" && (
            <div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 11, color: C.muted, letterSpacing: 1.2, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email Address</label>
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="farmer@example.com" type="email" style={inputStyle} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <label style={{ fontSize: 11, color: C.muted, letterSpacing: 1.2, textTransform: "uppercase" }}>Password</label>
                  <span style={{ fontSize: 12, color: C.saffron, cursor: "pointer" }}>Forgot password?</span>
                </div>
                <div style={{ position: "relative" }}>
                  <input value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" type={showPass ? "text" : "password"} style={{ ...inputStyle, paddingRight: 48 }} />
                  <span onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", cursor: "pointer", fontSize: 18, opacity: 0.6 }}>{showPass ? "🙈" : "👁️"}</span>
                </div>
              </div>
              <button onClick={onLogin} style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), width: "100%", padding: "16px", fontSize: 15, boxShadow: `0 10px 30px ${C.saffron}40`, animation: "glowPulse 3s ease-in-out infinite" }}>Sign In →</button>
              <div style={{ textAlign: "center", marginTop: 14 }}>
                <span style={{ color: C.muted, fontSize: 13 }}>Don't have an account? </span>
                <span style={{ color: C.saffron, fontSize: 13, cursor: "pointer", fontWeight: 700 }}>Register Free</span>
              </div>
            </div>
          )}

          {/* ── Remember Me ── */}
          {method !== "google" && (
            <div onClick={() => setRememberMe(!rememberMe)} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 18, cursor: "pointer", userSelect: "none" }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${rememberMe ? C.saffron : C.border}`, background: rememberMe ? `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s", boxShadow: rememberMe ? `0 2px 10px ${C.saffron}50` : "none" }}>
                {rememberMe && <span style={{ color: "#fff", fontSize: 12, fontWeight: 800, lineHeight: 1 }}>✓</span>}
              </div>
              <span style={{ fontSize: 13, color: rememberMe ? "rgba(255,255,255,0.85)" : C.muted, transition: "color 0.2s" }}>
                Remember this account for <span style={{ color: C.saffron, fontWeight: 700 }}>30 days</span>
              </span>
            </div>
          )}

          {/* Divider */}
          {method !== "google" && (
            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0" }}>
              <div style={{ flex: 1, height: 1, background: C.border }} />
              <span style={{ color: C.muted, fontSize: 12 }}>{t.orDemo}</span>
              <div style={{ flex: 1, height: 1, background: C.border }} />
            </div>
          )}

          {method !== "google" && (
            <button onClick={onLogin} style={{ ...btn("rgba(255,255,255,0.06)"), width: "100%", padding: "14px", fontSize: 14, border: `1px solid ${C.border}`, color: "rgba(255,255,255,0.7)" }}>
              ⚡ Quick Demo Login
            </button>
          )}

          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: 11, marginTop: 28 }}>© 2026 KisanSetu Technologies · 🇮🇳 Made in India</p>
        </div>
      </div>
    </div>
  );
}

// ─── LANGUAGE SELECTOR ────────────────────────────────────────────────────────
function LangSelectPage({ onSelect }) {
  const [selected, setSelected] = useState("English");
  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${C.saffron}14 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 80% 80%, ${C.indigo}14 0%, transparent 60%)` }} />

      {/* Floating emojis */}
      {["🌾","🌿","🌱","🍅","🥭","🌻"].map((e, i) => (
        <div key={i} style={{ position: "absolute", fontSize: 32, opacity: 0.08, animation: `floatAnim ${5 + i}s ${i * 0.8}s ease-in-out infinite`, left: `${10 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}>{e}</div>
      ))}

      <div style={{ position: "relative", maxWidth: 640, width: "100%", padding: "0 24px", animation: "fadeUp 0.7s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ width: 70, height: 70, borderRadius: 20, background: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 20px", boxShadow: `0 20px 50px ${C.saffron}40` }}>🌿</div>
          <h1 style={{ fontSize: 36, fontFamily: "'Playfair Display', serif", color: "#fff", fontWeight: 900, marginBottom: 12 }}>Choose Your Language</h1>
          <p style={{ color: C.muted }}>KisanSetu speaks your language. Pick one to continue.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 32 }}>
          {LANG_LIST.map((l) => (
            <div key={l.key} onClick={() => setSelected(l.key)} style={{
              background: selected === l.key ? `linear-gradient(135deg, ${C.saffron}22, ${C.terracotta}22)` : C.bgCard,
              border: `2px solid ${selected === l.key ? C.saffron : C.border}`,
              borderRadius: 18, padding: "20px 24px", cursor: "pointer",
              transition: "all 0.25s", display: "flex", alignItems: "center", gap: 14,
              transform: selected === l.key ? "scale(1.02)" : "scale(1)",
              boxShadow: selected === l.key ? `0 10px 30px ${C.saffron}25` : "none",
              animation: `popIn 0.4s ${LANG_LIST.indexOf(l) * 0.07}s ease both`,
            }}>
              <span style={{ fontSize: 32 }}>{l.flag}</span>
              <div>
                <div style={{ color: selected === l.key ? C.saffron : "#fff", fontWeight: 700, fontSize: 18 }}>{l.native}</div>
                <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{l.key !== "English" ? l.key : "English"}</div>
              </div>
              {selected === l.key && <div style={{ marginLeft: "auto", width: 24, height: 24, borderRadius: "50%", background: C.saffron, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✓</div>}
            </div>
          ))}
        </div>

        <button onClick={() => onSelect(selected)} style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), width: "100%", padding: "18px", fontSize: 17, boxShadow: `0 12px 40px ${C.saffron}45`, letterSpacing: 0.5 }}>
          {T[selected]?.continue || "Continue →"}
        </button>
      </div>
    </div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav({ active, setActive, lang, setLang, onLogout, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const currentLang = LANG_LIST.find(l => l.key === lang) || LANG_LIST[0];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(14,10,26,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "none",
      transition: "all 0.4s", padding: "0 4%",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setActive("Home")}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: `0 4px 15px ${C.saffron}50` }}>🌿</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 20, color: "#fff" }}>Kisan<span style={{ color: C.saffron }}>Setu</span></span>
        </div>

        <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
          {(t.nav || ["Home","AI Lab","Dashboard","Marketplace","Trace","Community","Audit","News"]).map((item, i) => {
            const keys = ["Home","AI Lab","Dashboard","Marketplace","Trace","Community","Audit","News"];
            const key = keys[i];
            return (
              <button key={key} onClick={() => setActive(key)} style={{
                background: active === key ? `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` : "transparent",
                border: "none", color: active === key ? "#fff" : "rgba(255,255,255,0.6)",
                padding: "7px 13px", borderRadius: 9, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600,
                transition: "all 0.2s",
                boxShadow: active === key ? `0 4px 15px ${C.saffron}40` : "none",
              }}>{item}</button>
            );
          })}

          {/* ── Language Switcher ── */}
          <div style={{ position: "relative", marginLeft: 8 }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{ ...btn("rgba(255,255,255,0.07)"), padding: "7px 12px", fontSize: 12, border: `1px solid ${langOpen ? C.saffron + "80" : C.border}`, borderRadius: 9, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}>
              <span>{currentLang.flag}</span>
              <span style={{ color: "rgba(255,255,255,0.8)", maxWidth: 60, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentLang.native}</span>
              <span style={{ color: C.muted, fontSize: 10, transition: "transform 0.2s", transform: langOpen ? "rotate(180deg)" : "none", display: "inline-block" }}>▼</span>
            </button>

            {langOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: C.bgCard, border: `1px solid ${C.saffron}40`, borderRadius: 16, padding: 8, minWidth: 200, boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px ${C.border}`, animation: "fadeUp 0.2s ease", zIndex: 999 }}>
                <div style={{ fontSize: 10, color: C.muted, letterSpacing: 1.5, textTransform: "uppercase", padding: "6px 12px 10px", borderBottom: `1px solid ${C.border}`, marginBottom: 6 }}>{t.switchLang || "Switch Language"}</div>
                {LANG_LIST.map((l) => (
                  <div key={l.key} onClick={() => { setLang(l.key); setLangOpen(false); }}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, cursor: "pointer", background: lang === l.key ? `${C.saffron}14` : "transparent", border: `1px solid ${lang === l.key ? C.saffron + "40" : "transparent"}`, transition: "all 0.15s", marginBottom: 3 }}
                    onMouseEnter={e => { if (lang !== l.key) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                    onMouseLeave={e => { if (lang !== l.key) e.currentTarget.style.background = "transparent"; }}>
                    <span style={{ fontSize: 20 }}>{l.flag}</span>
                    <div>
                      <div style={{ color: lang === l.key ? C.saffron : "#fff", fontWeight: 600, fontSize: 14 }}>{l.native}</div>
                    </div>
                    {lang === l.key && <span style={{ marginLeft: "auto", color: C.saffron, fontSize: 14 }}>✓</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button onClick={onLogout} style={{ ...btn("rgba(255,255,255,0.07)"), marginLeft: 6, padding: "7px 14px", fontSize: 12, border: `1px solid ${C.border}`, borderRadius: 9 }}>
            {t.logout || "Logout"}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────
function Particles() {
  const pts = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * 100, y: Math.random() * 100,
    size: Math.random() * 5 + 2, dur: Math.random() * 12 + 8,
    delay: Math.random() * 6, col: [C.saffron, C.indigo, C.teal, C.terracotta][i % 4],
    op: Math.random() * 0.3 + 0.1,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {pts.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, borderRadius: "50%", background: p.col, opacity: p.op, animation: `floatAnim ${p.dur}s ${p.delay}s infinite ease-in-out` }} />
      ))}
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ setActive, t }) {
  const features = [
    { icon: "🛰️", title: t.featCards?.[0]?.title || "Virtual Soil Sensor", desc: t.featCards?.[0]?.desc || "", color: C.saffron, action: "Dashboard" },
    { icon: "🔬", title: t.featCards?.[1]?.title || "AI Crop Diagnostics", desc: t.featCards?.[1]?.desc || "", color: C.teal, action: "AI Lab" },
    { icon: "🤝", title: t.featCards?.[2]?.title || "Group-Buy Market", desc: t.featCards?.[2]?.desc || "", color: C.indigo, action: "Marketplace" },
    { icon: "🔐", title: t.featCards?.[3]?.title || "Blockchain Quality Lock", desc: t.featCards?.[3]?.desc || "", color: C.terracotta, action: "Trace" },
    { icon: "📋", title: t.featCards?.[4]?.title || "Farm Audit Centre", desc: t.featCards?.[4]?.desc || "", color: "#B45CE0", action: "Audit" },
    { icon: "💬", title: t.featCards?.[5]?.title || "AI Community", desc: t.featCards?.[5]?.desc || "", color: C.gold, action: "Community" },
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Hero */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 60% at 50% 10%, ${C.saffron}15 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 85% 80%, ${C.indigo}15 0%, transparent 60%), ${C.bg}` }} />
        <Particles />

        {/* Decorative ring */}
        <div style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", width: 400, height: 400, borderRadius: "50%", border: `1px solid ${C.saffron}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 300, height: 300, borderRadius: "50%", border: `1px solid ${C.saffron}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: 90, animation: "floatAnim 5s ease-in-out infinite" }}>🌾</div>
          </div>
          {["🌱","💧","☀️","🤖"].map((em, i) => (
            <div key={i} style={{ position: "absolute", width: 44, height: 44, borderRadius: "50%", background: `${[C.saffron, C.teal, C.indigo, C.terracotta][i]}18`, border: `1px solid ${[C.saffron, C.teal, C.indigo, C.terracotta][i]}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, top: "50%", left: "50%", transform: `rotate(${i * 90}deg) translateY(-200px) rotate(-${i * 90}deg)`, marginTop: -22, marginLeft: -22 }}>{em}</div>
          ))}
        </div>

        <div style={{ position: "relative", maxWidth: 1300, margin: "0 auto", padding: "110px 5% 80px", width: "100%" }}>
          <div style={{ animation: "fadeUp 0.9s ease", maxWidth: 620 }}>
            <span style={{ display: "inline-block", background: `${C.saffron}18`, border: `1px solid ${C.saffron}50`, borderRadius: 50, padding: "6px 18px", fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.saffron, textTransform: "uppercase", marginBottom: 24 }}>🚀 {t.tagline}</span>
            <h1 style={{ fontSize: "clamp(40px, 5.5vw, 68px)", fontFamily: "'Playfair Display', serif", fontWeight: 900, lineHeight: 1.1, marginBottom: 24 }}>
              {t.hero[0]}<br />
              <span style={{ background: `linear-gradient(90deg, ${C.saffron}, ${C.terracottaLight}, ${C.gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200%", animation: "shimmer 5s linear infinite" }}>{t.hero[1]}</span>
            </h1>
            <p style={{ fontSize: 17, color: C.muted, lineHeight: 1.7, marginBottom: 40, maxWidth: 500 }}>{t.heroDesc}</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {[
                { label: t.scanCrop, action: "AI Lab", bg: `linear-gradient(135deg, ${C.teal}, ${C.tealDark})` },
                { label: t.sellHarvest, action: "Marketplace", bg: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` },
                { label: t.viewDash, action: "Dashboard", bg: "transparent", border: `2px solid ${C.saffron}55` },
              ].map(b => (
                <button key={b.label} onClick={() => setActive(b.action)} style={{ ...btn(b.bg), border: b.border, padding: "15px 26px", fontSize: 14, boxShadow: b.bg !== "transparent" ? `0 8px 30px rgba(0,0,0,0.3)` : "none" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}
                >{b.label}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "70px 5%", maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {[["2.3M+", "👨‍🌾", C.saffron], ["₹840Cr", "💰", C.indigo], ["94%", "🤖", C.teal], ["18 States", "🗺️", C.terracotta]].map(([v, icon, col], i) => {
            const [ref, inView] = useInView();
            return (
              <div key={i} ref={ref} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: "28px 20px", textAlign: "center", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(20px)", transition: `all 0.6s ${i * 0.1}s` }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: 34, fontWeight: 800, color: col, fontFamily: "'Playfair Display', serif" }}>{v}</div>
                <div style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>{t.stats[i]}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "20px 5% 100px", maxWidth: 1300, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: 38, fontFamily: "'Playfair Display', serif", marginBottom: 12 }}>{t.features}</h2>
        <p style={{ textAlign: "center", color: C.muted, marginBottom: 56 }}>{t.featuresub}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 22 }}>
          {features.map((f, i) => {
            const [ref, inView] = useInView();
            const [hov, setHov] = useState(false);
            return (
              <div key={f.title} ref={ref} onClick={() => setActive(f.action)}
                onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                style={{ background: hov ? `${f.color}0D` : C.bgGlass, border: `1px solid ${hov ? f.color : C.border}`, borderRadius: 22, padding: "30px 26px", cursor: "pointer", transition: "all 0.3s", transform: inView ? (hov ? "translateY(-8px)" : "none") : "translateY(30px)", opacity: inView ? 1 : 0, transitionDelay: `${i * 0.07}s`, boxShadow: hov ? `0 20px 50px rgba(0,0,0,0.25), 0 0 25px ${f.color}18` : "none" }}>
                <div style={{ width: 54, height: 54, borderRadius: 15, background: `${f.color}18`, border: `1px solid ${f.color}35`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 18, transition: "transform 0.3s", transform: hov ? "scale(1.12) rotate(-5deg)" : "none" }}>{f.icon}</div>
                <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10, fontFamily: "'Playfair Display', serif" }}>{f.title}</h3>
                <p style={{ color: C.muted, fontSize: 14, lineHeight: 1.65 }}>{f.desc}</p>
                <div style={{ marginTop: 18, color: f.color, fontSize: 13, fontWeight: 700 }}>{t.explore || "Explore →"}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Agri News */}
      <AgriNewsSection t={t} />
    </div>
  );
}

// ─── TRANSLATED NEWS DATA ─────────────────────────────────────────────────────
const T_NEWS = {
  English: [
    { tag: "Market", icon: "📈", color: C.teal, headline: "Onion prices surge 22% at Nashik APMC as rabi harvest delays hit supply", time: "2 hrs ago", source: "AgriWatch", hot: true },
    { tag: "Weather", icon: "🌧️", color: C.indigo, headline: "IMD warns of unseasonal rain across Vidarbha — wheat farmers urged to harvest early", time: "4 hrs ago", source: "IMD India", hot: false },
    { tag: "Policy", icon: "🏛️", color: C.saffron, headline: "Union Cabinet approves ₹6,000 crore PM-AASHA extension to benefit 8M+ farmers", time: "6 hrs ago", source: "Ministry of Agriculture", hot: true },
    { tag: "Commodity", icon: "🌾", color: C.terracotta, headline: "MSP for Kharif crops 2026-27 hiked by 5.4% — paddy to fetch ₹2,340 per quintal", time: "8 hrs ago", source: "PIB India", hot: false },
    { tag: "Technology", icon: "🤖", color: "#B45CE0", headline: "ICAR unveils drought-tolerant chickpea variety yielding 40% more under stress", time: "12 hrs ago", source: "ICAR News", hot: false },
    { tag: "Export", icon: "🚢", color: C.gold, headline: "Basmati rice exports cross $5.8B milestone — Pakistan, Iran demand at record high", time: "1 day ago", source: "APEDA", hot: false },
    { tag: "Pest Alert", icon: "🐛", color: C.danger, headline: "Fall armyworm outbreak in Karnataka maize belt — TNAU issues advisory", time: "1 day ago", source: "TNAU Advisory", hot: true },
    { tag: "Finance", icon: "💳", color: C.teal, headline: "Kisan Credit Card limit raised to ₹5 lakh with zero-interest for first 3 months", time: "2 days ago", source: "RBI Circular", hot: false },
  ],
  हिंदी: [
    { tag: "बाज़ार", icon: "📈", color: C.teal, headline: "नासिक APMC में प्याज की कीमतें 22% बढ़ीं, रबी फसल की देरी से आपूर्ति प्रभावित", time: "2 घंटे पहले", source: "AgriWatch", hot: true },
    { tag: "मौसम", icon: "🌧️", color: C.indigo, headline: "IMD ने विदर्भ में बेमौसम बारिश की चेतावनी दी — गेहूं किसानों को जल्दी कटाई की सलाह", time: "4 घंटे पहले", source: "IMD India", hot: false },
    { tag: "नीति", icon: "🏛️", color: C.saffron, headline: "केंद्रीय मंत्रिमंडल ने PM-AASHA विस्तार को मंजूरी दी, 8M+ किसानों को फायदा", time: "6 घंटे पहले", source: "कृषि मंत्रालय", hot: true },
    { tag: "जिंस", icon: "🌾", color: C.terracotta, headline: "खरीफ 2026-27 के लिए MSP 5.4% बढ़ा — धान ₹2,340 प्रति क्विंटल मिलेगा", time: "8 घंटे पहले", source: "PIB India", hot: false },
    { tag: "तकनीक", icon: "🤖", color: "#B45CE0", headline: "ICAR ने सूखा-सहिष्णु चने की किस्म जारी की, तनाव में 40% अधिक उपज", time: "12 घंटे पहले", source: "ICAR समाचार", hot: false },
    { tag: "निर्यात", icon: "🚢", color: C.gold, headline: "बासमती चावल निर्यात $5.8B के पार — पाकिस्तान, ईरान में रिकॉर्ड मांग", time: "1 दिन पहले", source: "APEDA", hot: false },
    { tag: "कीट चेतावनी", icon: "🐛", color: C.danger, headline: "कर्नाटक के मक्का क्षेत्र में फॉल आर्मीवर्म का प्रकोप — TNAU ने एडवाइजरी जारी की", time: "1 दिन पहले", source: "TNAU", hot: true },
    { tag: "वित्त", icon: "💳", color: C.teal, headline: "किसान क्रेडिट कार्ड की सीमा ₹5 लाख, पहले 3 महीने शून्य ब्याज", time: "2 दिन पहले", source: "RBI परिपत्र", hot: false },
  ],
  ಕನ್ನಡ: [
    { tag: "ಮಾರುಕಟ್ಟೆ", icon: "📈", color: C.teal, headline: "ನಾಸಿಕ್ APMC ನಲ್ಲಿ ಈರುಳ್ಳಿ ಬೆಲೆ 22% ಏರಿಕೆ — ರಬಿ ಕಟಾವು ವಿಳಂಬದಿಂದ ಪೂರೈಕೆ ಕಡಿಮೆ", time: "2 ಗಂಟೆ ಹಿಂದೆ", source: "AgriWatch", hot: true },
    { tag: "ಹವಾಮಾನ", icon: "🌧️", color: C.indigo, headline: "ವಿದರ್ಭದಲ್ಲಿ ಅಕಾಲಿಕ ಮಳೆ ಎಚ್ಚರಿಕೆ — ಗೋಧಿ ರೈತರಿಗೆ ಬೇಗ ಕಟಾವು ಮಾಡಲು ಸೂಚನೆ", time: "4 ಗಂಟೆ ಹಿಂದೆ", source: "IMD India", hot: false },
    { tag: "ನೀತಿ", icon: "🏛️", color: C.saffron, headline: "PM-AASHA ವಿಸ್ತರಣೆಗೆ ₹6,000 ಕೋಟಿ ಅನುಮೋದನೆ — 8M+ ರೈತರಿಗೆ ಪ್ರಯೋಜನ", time: "6 ಗಂಟೆ ಹಿಂದೆ", source: "ಕೃಷಿ ಸಚಿವಾಲಯ", hot: true },
    { tag: "ಸರಕು", icon: "🌾", color: C.terracotta, headline: "ಖರೀಫ್ 2026-27 MSP 5.4% ಹೆಚ್ಚಳ — ಭತ್ತಕ್ಕೆ ₹2,340 ಪ್ರತಿ ಕ್ವಿಂಟಲ್", time: "8 ಗಂಟೆ ಹಿಂದೆ", source: "PIB India", hot: false },
    { tag: "ತಂತ್ರಜ್ಞಾನ", icon: "🤖", color: "#B45CE0", headline: "ICAR ಬರ-ನಿರೋಧಕ ಕಡಲೆ ತಳಿ ಬಿಡುಗಡೆ — 40% ಹೆಚ್ಚು ಇಳುವರಿ", time: "12 ಗಂಟೆ ಹಿಂದೆ", source: "ICAR ಸುದ್ದಿ", hot: false },
    { tag: "ರಫ್ತು", icon: "🚢", color: C.gold, headline: "ಬಾಸ್ಮತಿ ಅಕ್ಕಿ ರಫ್ತು $5.8B ದಾಟಿದೆ — ಪಾಕಿಸ್ತಾನ, ಇರಾನ್ ಬೇಡಿಕೆ ದಾಖಲೆ ಮಟ್ಟದಲ್ಲಿ", time: "1 ದಿನ ಹಿಂದೆ", source: "APEDA", hot: false },
    { tag: "ಕೀಟ ಎಚ್ಚರಿಕೆ", icon: "🐛", color: C.danger, headline: "ಕರ್ನಾಟಕ ಮೆಕ್ಕೆ ಜೋಳ ಪ್ರದೇಶದಲ್ಲಿ ಆರ್ಮಿವರ್ಮ್ ಹರಡುತ್ತಿದೆ — TNAU ಸಲಹೆ", time: "1 ದಿನ ಹಿಂದೆ", source: "TNAU", hot: true },
    { tag: "ಹಣಕಾಸು", icon: "💳", color: C.teal, headline: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಮಿತಿ ₹5 ಲಕ್ಷ — ಮೊದಲ 3 ತಿಂಗಳು ಶೂನ್ಯ ಬಡ್ಡಿ", time: "2 ದಿನ ಹಿಂದೆ", source: "RBI", hot: false },
  ],
  தமிழ்: [
    { tag: "சந்தை", icon: "📈", color: C.teal, headline: "நாசிக் APMC-ல் வெங்காயம் 22% விலை உயர்வு — ரபி அறுவடை தாமதம்", time: "2 மணி நேரம் முன்பு", source: "AgriWatch", hot: true },
    { tag: "வானிலை", icon: "🌧️", color: C.indigo, headline: "விதர்பாவில் பருவகால மழை எச்சரிக்கை — கோதுமை விவசாயிகளுக்கு முன்கூட்டி அறுவடை அறிவுரை", time: "4 மணி நேரம் முன்பு", source: "IMD India", hot: false },
    { tag: "கொள்கை", icon: "🏛️", color: C.saffron, headline: "PM-AASHA நீட்டிப்புக்கு ₹6,000 கோடி அனுமதி — 8M+ விவசாயிகளுக்கு பலன்", time: "6 மணி நேரம் முன்பு", source: "வேளாண்மை அமைச்சகம்", hot: true },
    { tag: "பொருட்கள்", icon: "🌾", color: C.terracotta, headline: "கரீஃப் 2026-27 MSP 5.4% உயர்வு — நெல்லுக்கு ₹2,340 குவிண்டால்", time: "8 மணி நேரம் முன்பு", source: "PIB India", hot: false },
    { tag: "தொழில்நுட்பம்", icon: "🤖", color: "#B45CE0", headline: "ICAR வறட்சி தாங்கும் கொண்டைக்கடலை ரகம் வெளியிட்டது — 40% மகசூல் அதிகம்", time: "12 மணி நேரம் முன்பு", source: "ICAR", hot: false },
    { tag: "ஏற்றுமதி", icon: "🚢", color: C.gold, headline: "பாஸ்மதி அரிசி ஏற்றுமதி $5.8B கடந்தது — பாகிஸ்தான், ஈரான் தேவை சாதனை", time: "1 நாள் முன்பு", source: "APEDA", hot: false },
    { tag: "பூச்சி எச்சரிக்கை", icon: "🐛", color: C.danger, headline: "கர்நாடகாவின் மக்காசோளப் பகுதியில் ஆர்மிவார்ம் — TNAU அறிவிப்பு", time: "1 நாள் முன்பு", source: "TNAU", hot: true },
    { tag: "நிதி", icon: "💳", color: C.teal, headline: "கிசான் கிரெடிட் கார்டு வரம்பு ₹5 லட்சம் — முதல் 3 மாதம் வட்டியில்லாமல்", time: "2 நாட்கள் முன்பு", source: "RBI", hot: false },
  ],
  తెలుగు: [
    { tag: "మార్కెట్", icon: "📈", color: C.teal, headline: "నాసిక్ APMC లో ఉల్లిపాయ ధర 22% పెరిగింది — రబీ కోత ఆలస్యం వల్ల సరఫరా తక్కువ", time: "2 గంటల క్రితం", source: "AgriWatch", hot: true },
    { tag: "వాతావరణం", icon: "🌧️", color: C.indigo, headline: "విదర్భలో అకాల వర్షం హెచ్చరిక — గోధుమ రైతులకు ముందుగా కోయమని సూచన", time: "4 గంటల క్రితం", source: "IMD India", hot: false },
    { tag: "విధానం", icon: "🏛️", color: C.saffron, headline: "PM-AASHA పొడిగింపుకు ₹6,000 కోట్లు ఆమోదం — 8M+ రైతులకు ప్రయోజనం", time: "6 గంటల క్రితం", source: "వ్యవసాయ మంత్రిత్వ శాఖ", hot: true },
    { tag: "వస్తువులు", icon: "🌾", color: C.terracotta, headline: "ఖరీఫ్ 2026-27 MSP 5.4% పెంపు — వరి ₹2,340 క్వింటాల్ చేరుకుంటుంది", time: "8 గంటల క్రితం", source: "PIB India", hot: false },
    { tag: "సాంకేతికత", icon: "🤖", color: "#B45CE0", headline: "ICAR కరువు-తట్టుకునే శనగ రకాన్ని విడుదల చేసింది — 40% అధిక దిగుబడి", time: "12 గంటల క్రితం", source: "ICAR వార్తలు", hot: false },
    { tag: "ఎగుమతి", icon: "🚢", color: C.gold, headline: "బాస్మతి బియ్యం ఎగుమతి $5.8B దాటింది — పాకిస్తాన్, ఇరాన్ డిమాండ్ రికార్డు", time: "1 రోజు క్రితం", source: "APEDA", hot: false },
    { tag: "పురుగు హెచ్చరిక", icon: "🐛", color: C.danger, headline: "కర్ణాటక మొక్కజొన్న ప్రాంతంలో ఆర్మీవార్మ్ — TNAU సలహా జారీ", time: "1 రోజు క్రితం", source: "TNAU", hot: true },
    { tag: "ఆర్థికం", icon: "💳", color: C.teal, headline: "కిసాన్ క్రెడిట్ కార్డ్ పరిమితి ₹5 లక్షలు — మొదటి 3 నెలలు వడ్డీ లేదు", time: "2 రోజుల క్రితం", source: "RBI", hot: false },
  ],
  मराठी: [
    { tag: "बाजार", icon: "📈", color: C.teal, headline: "नाशिक APMC मध्ये कांद्याच्या किमती 22% वाढल्या — रब्बी कापणीच्या उशिरामुळे पुरवठा कमी", time: "2 तास आधी", source: "AgriWatch", hot: true },
    { tag: "हवामान", icon: "🌧️", color: C.indigo, headline: "विदर्भात अवकाळी पावसाचा इशारा — गहू शेतकऱ्यांना लवकर कापणी करण्याचा सल्ला", time: "4 तास आधी", source: "IMD India", hot: false },
    { tag: "धोरण", icon: "🏛️", color: C.saffron, headline: "PM-AASHA विस्तारासाठी ₹6,000 कोटी मंजूर — 8M+ शेतकऱ्यांना फायदा", time: "6 तास आधी", source: "कृषी मंत्रालय", hot: true },
    { tag: "माल", icon: "🌾", color: C.terracotta, headline: "खरीप 2026-27 MSP 5.4% वाढ — धानाला ₹2,340 प्रति क्विंटल मिळणार", time: "8 तास आधी", source: "PIB India", hot: false },
    { tag: "तंत्रज्ञान", icon: "🤖", color: "#B45CE0", headline: "ICAR ने दुष्काळ-प्रतिरोधी हरभरा जात जारी केली — 40% जास्त उत्पन्न", time: "12 तास आधी", source: "ICAR बातम्या", hot: false },
    { tag: "निर्यात", icon: "🚢", color: C.gold, headline: "बासमती तांदूळ निर्यात $5.8B ओलांडली — पाकिस्तान, इराण मागणी विक्रमी", time: "1 दिवस आधी", source: "APEDA", hot: false },
    { tag: "कीड इशारा", icon: "🐛", color: C.danger, headline: "कर्नाटकातील मक्का पट्ट्यात आर्मीवर्मचा उद्रेक — TNAU ने सल्ला जारी केला", time: "1 दिवस आधी", source: "TNAU", hot: true },
    { tag: "वित्त", icon: "💳", color: C.teal, headline: "किसान क्रेडिट कार्डची मर्यादा ₹5 लाख — पहिले 3 महिने शून्य व्याज", time: "2 दिवस आधी", source: "RBI", hot: false },
  ],
};

// ─── NEWS PAGE ────────────────────────────────────────────────────────────────
function NewsPage({ t }) {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', sans-serif", padding: "90px 0 0" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "40px 5% 20px" }}>
        <div style={{ marginBottom: 8 }}>
          <span style={{ display: "inline-block", background: `${C.saffron}18`, border: `1px solid ${C.saffron}50`, borderRadius: 50, padding: "6px 18px", fontSize: 11, fontWeight: 700, letterSpacing: 2, color: C.saffron, textTransform: "uppercase" }}>📡 {t.newsLive || "Live Updates"}</span>
        </div>
        <h1 style={{ fontSize: 48, fontFamily: "'Playfair Display', serif", fontWeight: 900, marginBottom: 8 }}>
          {t.newsTitle || "Agri News & Markets"}
        </h1>
        <p style={{ color: C.muted, fontSize: 16, marginBottom: 0 }}>{t.ailabDesc ? t.newsTitle : "India's agricultural news, mandi prices & weather — all in one place"}</p>
      </div>
      <AgriNewsSection t={t} fullPage />
    </div>
  );
}

const MANDI_PRICES = [
  { crop: "🍅 Tomato", market: "Nashik", price: "₹28", change: "+18%", up: true },
  { crop: "🧅 Onion", market: "Lasalgaon", price: "₹32", change: "+22%", up: true },
  { crop: "🌾 Wheat", market: "Amritsar", price: "₹24", change: "+4%", up: true },
  { crop: "🥭 Mango", market: "Ratnagiri", price: "₹120", change: "-12%", up: false },
  { crop: "🥔 Potato", market: "Agra", price: "₹19", change: "+6%", up: true },
  { crop: "🌽 Maize", market: "Davangere", price: "₹22", change: "-3%", up: false },
];

function AgriNewsSection({ t = T.English, fullPage = false }) {
  const [activeTab, setActiveTab] = useState("news");
  const [ticker, setTicker] = useState(0);
  const [ref, inView] = useInView();

  useEffect(() => {
    const iv = setInterval(() => setTicker(tk => (tk + 1) % MANDI_PRICES.length), 2200);
    return () => clearInterval(iv);
  }, []);

  // Find which language key matches this t object
  const langKey = Object.keys(T).find(k => T[k] === t) || "English";
  const NEWS = T_NEWS[langKey] || T_NEWS.English;

  return (
    <section ref={ref} style={{ padding: "0 5% 100px", maxWidth: 1300, margin: "0 auto", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)", transition: "all 0.8s ease" }}>

      {/* Section Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: C.danger, animation: "pulse 1.5s ease-in-out infinite", boxShadow: `0 0 10px ${C.danger}` }} />
            <span style={{ fontSize: 11, color: C.danger, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>{t.newsLive || "Live Updates"}</span>
          </div>
          <h2 style={{ fontSize: 36, fontFamily: "'Playfair Display', serif", color: "#fff" }}>{(t.newsTitle || "Agri News & Markets").split(" ").slice(0,2).join(" ")} <span style={{ color: C.saffron }}>{(t.newsTitle || "Agri News & Markets").split(" ").slice(2).join(" ")}</span></h2>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 4, gap: 4 }}>
          {[["news", t.newsFeedTab || "📰 News Feed"], ["mandi", t.mandiTab || "📊 Mandi Prices"]].map(([key, label]) => (
            <button key={key} onClick={() => setActiveTab(key)} style={{ ...btn(activeTab === key ? `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` : "transparent"), padding: "9px 18px", fontSize: 13, borderRadius: 9, boxShadow: activeTab === key ? `0 4px 15px ${C.saffron}35` : "none" }}>{label}</button>
          ))}
        </div>
      </div>

      {/* Live Price Ticker bar */}
      <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "12px 20px", marginBottom: 28, display: "flex", alignItems: "center", gap: 16, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.teal, animation: "pulse 1.5s infinite" }} />
          <span style={{ fontSize: 11, fontWeight: 800, color: C.teal, letterSpacing: 1.5, textTransform: "uppercase" }}>{t.mandiLive || "Mandi Live"}</span>
        </div>
        <div style={{ width: 1, height: 24, background: C.border, flexShrink: 0 }} />
        <div style={{ flex: 1, overflow: "hidden", display: "flex", gap: 32, alignItems: "center" }}>
          {MANDI_PRICES.map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, opacity: i === ticker ? 1 : 0.45, transition: "opacity 0.5s", transform: i === ticker ? "scale(1.05)" : "scale(1)", transitionProperty: "opacity, transform" }}>
              <span style={{ fontSize: 14 }}>{p.crop}</span>
              <span style={{ fontWeight: 700, color: "#fff", fontSize: 13 }}>{p.price}/kg</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: p.up ? C.teal : C.danger }}>{p.change}</span>
            </div>
          ))}
        </div>
        <span style={{ fontSize: 11, color: C.muted, flexShrink: 0 }}>{t.updatedNow || "Updated: just now"}</span>
      </div>

      {/* News Feed Tab */}
      {activeTab === "news" && (
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {NEWS.slice(0, 5).map((n, i) => {
              const [hov, setHov] = useState(false);
              return (
                <div key={i} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ background: hov ? "rgba(255,255,255,0.05)" : C.bgCard, border: `1px solid ${hov ? n.color + "55" : C.border}`, borderRadius: 16, padding: "18px 20px", cursor: "pointer", transition: "all 0.25s", display: "flex", gap: 16, alignItems: "flex-start", transform: hov ? "translateX(4px)" : "none", animation: `fadeUp 0.5s ${i * 0.07}s ease both` }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${n.color}18`, border: `1px solid ${n.color}35`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{n.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                      <span style={{ background: `${n.color}20`, border: `1px solid ${n.color}40`, borderRadius: 50, padding: "2px 10px", fontSize: 10, fontWeight: 700, color: n.color }}>{n.tag}</span>
                      {n.hot && <span style={{ background: `${C.danger}20`, border: `1px solid ${C.danger}40`, borderRadius: 50, padding: "2px 10px", fontSize: 10, fontWeight: 700, color: C.danger }}>{t.trending || "🔥 Trending"}</span>}
                      <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{n.time}</span>
                    </div>
                    <p style={{ fontSize: 14, color: hov ? "#fff" : "rgba(255,255,255,0.8)", lineHeight: 1.55, marginBottom: 6, transition: "color 0.2s" }}>{n.headline}</p>
                    <span style={{ fontSize: 11, color: C.muted }}>📰 {n.source}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Weather widget */}
            <div style={{ background: `linear-gradient(135deg, ${C.indigo}25, ${C.teal}15)`, border: `1px solid ${C.indigo}40`, borderRadius: 18, padding: "22px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{t.weatherToday || "Today · Dharwad"}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", fontFamily: "'Playfair Display', serif" }}>27°C ⛅</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: C.teal, fontWeight: 700, marginBottom: 4 }}>Humidity 68%</div>
                  <div style={{ fontSize: 12, color: C.saffron, fontWeight: 700 }}>Wind 12 km/h</div>
                </div>
              </div>
              <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
                🌾 <strong style={{ color: C.teal }}>{t.farmingTip || "Farming tip:"}</strong> {t.farmingTipText || "Good day for spraying — low humidity reduces pesticide evaporation."}
              </div>
            </div>

            {NEWS.slice(5).map((n, i) => {
              const [hov, setHov] = useState(false);
              return (
                <div key={i} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ background: hov ? "rgba(255,255,255,0.05)" : C.bgCard, border: `1px solid ${hov ? n.color + "55" : C.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", transition: "all 0.25s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <span style={{ fontSize: 16 }}>{n.icon}</span>
                    <span style={{ background: `${n.color}20`, border: `1px solid ${n.color}35`, borderRadius: 50, padding: "2px 9px", fontSize: 10, fontWeight: 700, color: n.color }}>{n.tag}</span>
                    <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{n.time}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>{n.headline}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mandi Prices Tab */}
      {activeTab === "mandi" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, marginBottom: 24 }}>
            {MANDI_PRICES.map((p, i) => {
              const [hov, setHov] = useState(false);
              return (
                <div key={i} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ background: hov ? "rgba(255,255,255,0.05)" : C.bgCard, border: `1px solid ${hov ? (p.up ? C.teal : C.danger) + "55" : C.border}`, borderRadius: 18, padding: "22px 20px", transition: "all 0.25s", transform: hov ? "translateY(-4px)" : "none", animation: `fadeUp 0.4s ${i * 0.08}s ease both` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <span style={{ fontSize: 36 }}>{p.crop.split(" ")[0]}</span>
                    <div style={{ background: p.up ? `${C.teal}20` : `${C.danger}20`, border: `1px solid ${p.up ? C.teal : C.danger}40`, borderRadius: 8, padding: "4px 12px" }}>
                      <span style={{ fontSize: 14, fontWeight: 800, color: p.up ? C.teal : C.danger }}>{p.up ? "▲" : "▼"} {p.change}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{p.crop.split(" ").slice(1).join(" ")}</div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: C.saffron, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>{p.price}<span style={{ fontSize: 13, fontWeight: 400, color: C.muted }}>/kg</span></div>
                  <div style={{ fontSize: 12, color: C.muted }}>📍 {p.market} APMC</div>
                  <div style={{ marginTop: 14, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
                    <div style={{ height: "100%", width: p.up ? "72%" : "38%", background: p.up ? `linear-gradient(90deg, ${C.teal}, ${C.tealDark})` : `linear-gradient(90deg, ${C.danger}, #FF6B6B)`, borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: "center", padding: "16px", background: C.bgCard, borderRadius: 14, border: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 13, color: C.muted }}>🔄 {t.mandiNote || "Mandi prices updated every"} <strong style={{ color: C.teal }}>{t.mandiMin || "15 minutes"}</strong> {t.mandiVia || "via AGMARKNET · Data as of"} <strong style={{ color: "#fff" }}>Feb 20, 2026 · 10:45 AM</strong></span>
          </div>
        </div>
      )}
    </section>
  );
}

function AILabPage({ t }) {
  const [stage, setStage] = useState("idle");
  const [img, setImg] = useState(null);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();
  const diagnoses = [
    { disease: "Early Blight (Alternaria)", confidence: 92, severity: "Moderate", cure: "Mancozeb 75% WP", cost: "₹240/kg", icon: "🍅", grade: "Grade B" },
    { disease: "Powdery Mildew", confidence: 87, severity: "Mild", cure: "Sulfur 80% WP Spray", cost: "₹180/kg", icon: "🌿", grade: "Grade A" },
    { disease: "Leaf Rust", confidence: 95, severity: "Severe", cure: "Propiconazole 25% EC", cost: "₹320/500ml", icon: "🌾", grade: "Grade C" },
  ];
  const [result] = useState(() => diagnoses[Math.floor(Math.random() * diagnoses.length)]);

  const handleFile = (file) => {
    if (!file) return;
    setImg(URL.createObjectURL(file)); setStage("analyzing"); setProgress(0);
    const iv = setInterval(() => setProgress(p => { if (p >= 100) { clearInterval(iv); setStage("result"); return 100; } return p + Math.random() * 10; }), 180);
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", padding: "100px 5% 60px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ background: `${C.teal}18`, border: `1px solid ${C.teal}50`, borderRadius: 50, padding: "6px 18px", fontSize: 11, fontWeight: 700, color: C.teal, letterSpacing: 2, textTransform: "uppercase" }}>{t.ailab}</span>
          <h1 style={{ fontSize: 46, fontFamily: "'Playfair Display', serif", margin: "18px 0 12px" }}>{t.ailab}</h1>
          <p style={{ color: C.muted, fontSize: 16 }}>{t.ailabDesc}</p>
        </div>

        {stage === "idle" && (
          <div onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => fileRef.current.click()}
            style={{ border: `2px dashed ${dragOver ? C.teal : C.border}`, borderRadius: 24, padding: "80px 40px", textAlign: "center", cursor: "pointer", transition: "all 0.3s", background: dragOver ? `${C.teal}08` : C.bgGlass }}>
            <div style={{ fontSize: 60, marginBottom: 18, animation: "floatAnim 4s ease-in-out infinite" }}>📸</div>
            <h3 style={{ fontSize: 22, marginBottom: 10 }}>{t.dropPhoto}</h3>
            <p style={{ color: C.muted, marginBottom: 24 }}>Supports JPG, PNG, WEBP — max 10MB</p>
            <button style={{ ...btn(`linear-gradient(135deg, ${C.teal}, ${C.tealDark})`), padding: "13px 30px", fontSize: 14 }}>{t.choosePhoto}</button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
          </div>
        )}

        {stage === "analyzing" && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            {img && <img src={img} alt="" style={{ width: 180, height: 180, objectFit: "cover", borderRadius: 20, marginBottom: 36, border: `3px solid ${C.teal}` }} />}
            <h3 style={{ marginBottom: 20 }}>{t.analyzeText}</h3>
            {/* Scan line effect */}
            <div style={{ position: "relative", width: 180, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 4, margin: "0 auto 16px", overflow: "hidden" }}>
              <div style={{ height: "100%", background: `linear-gradient(90deg, ${C.teal}, ${C.saffron})`, borderRadius: 4, width: `${Math.min(progress, 100)}%`, transition: "width 0.3s" }} />
            </div>
            <p style={{ color: C.muted }}>{Math.min(Math.round(progress), 100)}% — Multi-spectral analysis...</p>
          </div>
        )}

        {stage === "result" && (
          <div style={{ animation: "fadeUp 0.6s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 22, marginBottom: 22 }}>
              <div style={{ background: C.bgCard, borderRadius: 20, padding: 24, border: `1px solid ${C.border}` }}>
                {img && <img src={img} alt="" style={{ width: "100%", borderRadius: 14, marginBottom: 16, maxHeight: 200, objectFit: "cover" }} />}
                <div style={{ background: `${C.saffron}18`, border: `1px solid ${C.saffron}40`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 22 }}>🏅</span>
                  <div>
                    <div style={{ fontSize: 11, color: C.muted }}>AI Quality Grade</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: C.saffron }}>{result.grade}</div>
                  </div>
                </div>
              </div>
              <div style={{ background: C.bgCard, borderRadius: 20, padding: 28, border: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${C.danger}18`, border: `1px solid ${C.danger}35`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{result.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: C.muted, letterSpacing: 1 }}>DETECTED</div>
                    <div style={{ fontSize: 17, fontWeight: 700 }}>{result.disease}</div>
                  </div>
                </div>
                {[["AI Confidence", `${result.confidence}%`, C.teal], ["Severity", result.severity, result.severity === "Severe" ? C.danger : result.severity === "Moderate" ? C.saffron : C.teal], ["Recommended Cure", result.cure, C.indigo], ["Estimated Cost", result.cost, C.gold]].map(([l, v, col]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: `1px solid ${C.border}` }}>
                    <span style={{ color: C.muted, fontSize: 14 }}>{l}</span>
                    <span style={{ color: col, fontWeight: 700, fontSize: 14 }}>{v}</span>
                  </div>
                ))}
                <button style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), marginTop: 22, width: "100%", padding: "15px", fontSize: 15, boxShadow: `0 8px 25px ${C.saffron}40` }}>🛒 Buy {result.cure} →</button>
              </div>
            </div>
            <div style={{ background: `${C.indigo}10`, border: `1px solid ${C.indigo}35`, borderRadius: 16, padding: "18px 22px", display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 28 }}>🔐</span>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Blockchain Certificate Generated</div>
                <div style={{ fontSize: 13, color: C.muted }}>Hash: 0xA3F2...C891 — {result.grade} certificate locked to Batch #KS-{Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
              </div>
              <div style={{ marginLeft: "auto", background: `${C.indigo}35`, borderRadius: 8, padding: "8px 14px", fontSize: 12, color: "#A78BFA", fontWeight: 700, whiteSpace: "nowrap" }}>View →</div>
            </div>
            <button onClick={() => { setStage("idle"); setImg(null); }} style={{ marginTop: 18, ...btn("transparent"), border: `1px solid ${C.border}`, color: C.muted, padding: "11px 22px" }}>← Scan Another</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({ t }) {
  const [moisture, setMoisture] = useState(64);
  const [irrigating, setIrrigating] = useState(false);
  useEffect(() => {
    if (irrigating) { const iv = setInterval(() => setMoisture(m => Math.min(m + 2, 90)), 300); return () => clearInterval(iv); }
  }, [irrigating]);
  const mc = moisture < 40 ? C.danger : moisture < 60 ? C.saffron : C.teal;
  const hours = Array.from({ length: 7 }, (_, i) => ({ h: `${8 + i}:00`, temp: 22 + i * 1.5 + Math.random() * 2, humidity: 65 - i * 3 }));

  return (
    <div style={{ background: C.bg, minHeight: "100vh", padding: "100px 5% 60px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
          <div>
            <h1 style={{ fontSize: 38, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>{t.dashboard}</h1>
            <p style={{ color: C.muted }}>{t.dashDesc}</p>
          </div>
          <div style={{ background: `${C.teal}18`, border: `1px solid ${C.teal}40`, borderRadius: 12, padding: "10px 18px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 9, height: 9, borderRadius: "50%", background: C.teal, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: C.teal }}>LIVE — Dharwad, Karnataka</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 18, marginBottom: 26 }}>
          {[[`${moisture}%`, "💧", mc, "Soil Moisture", moisture < 50 ? "⚠️ Irrigation needed" : "✅ Optimal"],
            ["42 kg/ha", "🌿", C.saffron, "Nitrogen Level", "✅ Adequate"],
            ["0.72", "🛰️", C.indigo, "NDVI Greenness", "📡 Sentinel-2 data"],
            ["6:30 AM", "⏰", C.teal, "Best Water Time", "🌤️ Low evaporation"]].map(([v, icon, col, label, sub]) => (
            <div key={label} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 18, padding: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 11, color: C.muted, letterSpacing: 1, textTransform: "uppercase" }}>{label}</span>
                <span style={{ fontSize: 26 }}>{icon}</span>
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: col, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>{v}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 18, marginBottom: 26 }}>
          <div style={{ background: C.bgCard, borderRadius: 18, padding: 26, border: `1px solid ${C.border}`, textAlign: "center" }}>
            <h3 style={{ marginBottom: 22, fontSize: 15, color: C.muted }}>💧 Virtual Soil Moisture</h3>
            <svg width="170" height="170" style={{ margin: "0 auto 18px", display: "block" }}>
              <circle cx="85" cy="85" r="66" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
              <circle cx="85" cy="85" r="66" fill="none" stroke={mc} strokeWidth="12"
                strokeDasharray={`${moisture / 100 * 415} 415`} strokeLinecap="round"
                transform="rotate(-90 85 85)" style={{ transition: "all 0.5s" }} />
              <text x="85" y="80" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800" fontFamily="Playfair Display">{moisture}%</text>
              <text x="85" y="100" textAnchor="middle" fill={mc} fontSize="11">Moisture</text>
            </svg>
            <button onClick={() => setIrrigating(!irrigating)} style={{ ...btn(irrigating ? `${C.danger}25` : `linear-gradient(135deg, ${C.teal}, ${C.tealDark})`), border: irrigating ? `1px solid ${C.danger}55` : "none", width: "100%", padding: "13px", fontSize: 13 }}>
              {irrigating ? "⏹ Stop Irrigation" : "▶️ Start Smart Irrigation"}
            </button>
          </div>

          <div style={{ background: C.bgCard, borderRadius: 18, padding: 26, border: `1px solid ${C.border}` }}>
            <h3 style={{ marginBottom: 22, fontSize: 15, color: C.muted }}>🌤️ Today's Weather Forecast</h3>
            {hours.map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "9px 0", borderBottom: i < 6 ? `1px solid ${C.border}` : "none" }}>
                <span style={{ width: 48, fontSize: 12, color: C.muted }}>{h.h}</span>
                <span>{h.temp > 28 ? "☀️" : "⛅"}</span>
                <div style={{ flex: 1, height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
                  <div style={{ height: "100%", width: `${(h.temp - 20) / 15 * 100}%`, background: `linear-gradient(90deg, ${C.indigo}, ${C.saffron})`, borderRadius: 3, transition: "width 1s" }} />
                </div>
                <span style={{ fontSize: 12, color: C.saffron, width: 50, textAlign: "right" }}>{h.temp.toFixed(1)}°C</span>
                <span style={{ fontSize: 12, color: C.teal, width: 50, textAlign: "right" }}>{h.humidity.toFixed(0)}%💧</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: `${C.saffron}10`, border: `1px solid ${C.saffron}40`, borderRadius: 16, padding: "18px 22px", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 28 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: 700, color: C.saffron, marginBottom: 4 }}>Smart Alert: Light Frost Expected</div>
            <div style={{ fontSize: 13, color: C.muted }}>Satellite thermal data indicates possible frost in next 48hrs. Consider covering sensitive crops.</div>
          </div>
          <button style={{ ...btn(C.saffron, "#000"), marginLeft: "auto", padding: "10px 18px", fontSize: 13, whiteSpace: "nowrap" }}>Set Reminder</button>
        </div>
      </div>
    </div>
  );
}

// ─── MARKETPLACE ──────────────────────────────────────────────────────────────
const CROPS = [
  { name: "Premium Tomatoes", farmer: "Raju Patil, Nashik", qty: "2.4 tons", price: 28, prev: 22, trend: "up", grade: "A", grouped: true, icon: "🍅", cat: "Vegetables" },
  { name: "Alphonso Mangoes", farmer: "Suresh Nair, Ratnagiri", qty: "800 kg", price: 120, prev: 140, trend: "down", grade: "A+", grouped: false, icon: "🥭", cat: "Fruits" },
  { name: "Organic Wheat", farmer: "Harpreet Singh, Amritsar", qty: "5 tons", price: 24, prev: 23, trend: "up", grade: "A", grouped: true, icon: "🌾", cat: "Grains" },
  { name: "Fresh Spinach", farmer: "Lakshmi Devi, Bengaluru", qty: "400 kg", price: 18, prev: 18, trend: "flat", grade: "B+", grouped: false, icon: "🥬", cat: "Leafy" },
  { name: "Red Onions", farmer: "Group Buy — 6 Farmers, Nashik", qty: "12 tons", price: 32, prev: 26, trend: "up", grade: "A", grouped: true, icon: "🧅", cat: "Vegetables" },
  { name: "Pomegranates", farmer: "Vijay Reddy, Solapur", qty: "600 kg", price: 85, prev: 90, trend: "down", grade: "A+", grouped: false, icon: "🍓", cat: "Fruits" },
];

function MarketplacePage({ t }) {
  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState([]);
  const cats = ["All", "Vegetables", "Fruits", "Grains", "Leafy"];
  const filtered = filter === "All" ? CROPS : CROPS.filter(c => c.cat === filter);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", padding: "100px 5% 60px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
          <div>
            <h1 style={{ fontSize: 38, fontFamily: "'Playfair Display', serif", marginBottom: 6 }}>{t.marketplace}</h1>
            <p style={{ color: C.muted }}>{t.marketDesc}</p>
          </div>
          <div style={{ background: `${C.saffron}14`, border: `1px solid ${C.saffron}40`, borderRadius: 14, padding: "13px 18px", cursor: "pointer" }}>
            🛒 Cart <span style={{ background: C.saffron, borderRadius: "50%", padding: "2px 7px", fontSize: 11, fontWeight: 800, color: "#000", marginLeft: 6 }}>{cart.length}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 30, flexWrap: "wrap" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ ...btn(filter === c ? `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` : "rgba(255,255,255,0.05)"), border: filter === c ? "none" : `1px solid ${C.border}`, padding: "9px 20px", borderRadius: 50, fontSize: 13 }}>{c}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 18 }}>
          {filtered.map((crop) => {
            const [hov, setHov] = useState(false);
            const tc = crop.trend === "up" ? C.teal : crop.trend === "down" ? C.danger : C.saffron;
            return (
              <div key={crop.name} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                style={{ background: hov ? "rgba(255,255,255,0.05)" : C.bgCard, border: `1px solid ${hov ? C.saffron + "55" : C.border}`, borderRadius: 20, padding: 22, transition: "all 0.3s", transform: hov ? "translateY(-6px)" : "none", boxShadow: hov ? "0 20px 50px rgba(0,0,0,0.25)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                  <span style={{ fontSize: 40 }}>{crop.icon}</span>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span style={{ background: `${C.teal}18`, border: `1px solid ${C.teal}35`, borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: C.teal }}>🏅 {crop.grade}</span>
                    {crop.grouped && <span style={{ background: `${C.indigo}18`, border: `1px solid ${C.indigo}35`, borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "#A78BFA" }}>🤝 Group</span>}
                  </div>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 5, fontFamily: "'Playfair Display', serif" }}>{crop.name}</h3>
                <p style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>👨‍🌾 {crop.farmer}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: C.saffron, fontFamily: "'Playfair Display', serif" }}>₹{crop.price}<span style={{ fontSize: 12, fontWeight: 400, color: C.muted }}>/kg</span></div>
                    <div style={{ fontSize: 11, color: tc }}>{crop.trend === "up" ? "↑" : crop.trend === "down" ? "↓" : "→"} from ₹{crop.prev}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: C.muted }}>Available</div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{crop.qty}</div>
                  </div>
                </div>
                <button onClick={() => setCart(c => [...c, crop.name])} style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), width: "100%", padding: "13px", fontSize: 13 }}>Add to Cart 🛒</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── TRACE ────────────────────────────────────────────────────────────────────
function TracePage({ t }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const batch = {
    id: "KS-A4F2C8", product: "Alphonso Mango", grade: "A+", farmer: "Suresh Nair", village: "Devgad, Ratnagiri",
    steps: [
      { stage: "🌳 Harvested", date: "Feb 12, 2026", loc: "Devgad Farm", detail: "Hand-picked at peak ripeness", done: true },
      { stage: "🔬 AI Graded", date: "Feb 12, 2026", loc: "KisanSetu Lab", detail: "Gemini AI: Grade A+ | Brix 18.2", done: true },
      { stage: "🔐 Certified", date: "Feb 13, 2026", loc: "Blockchain Node", detail: "Hash: 0xA3F2...C891", done: true },
      { stage: "🚚 Dispatched", date: "Feb 14, 2026", loc: "Ratnagiri Cold Chain", detail: "Temp maintained 12-15°C", done: true },
      { stage: "🏪 At Retailer", date: "Feb 16, 2026", loc: "BigBasket, Bengaluru", detail: "Stock: 150kg", done: false },
    ],
  };

  const handleSearch = () => { if (!input.trim()) return; setLoading(true); setTimeout(() => { setResult(batch); setLoading(false); }, 1800); };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", padding: "100px 5% 60px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ background: `${C.indigo}18`, border: `1px solid ${C.indigo}50`, borderRadius: 50, padding: "6px 18px", fontSize: 11, fontWeight: 700, color: "#A78BFA", letterSpacing: 2, textTransform: "uppercase" }}>🔍 Farm-to-Fork</span>
          <h1 style={{ fontSize: 44, fontFamily: "'Playfair Display', serif", margin: "18px 0 12px" }}>{t.traceTitle}</h1>
          <p style={{ color: C.muted }}>{t.traceDesc}</p>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()}
            placeholder="Enter Batch ID (e.g. KS-A4F2C8)..."
            style={{ flex: 1, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 20px", color: "#fff", fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none" }} />
          <button onClick={handleSearch} style={{ ...btn(`linear-gradient(135deg, ${C.indigo}, ${C.indigoDark})`), padding: "0 28px", fontSize: 14, boxShadow: `0 8px 25px ${C.indigo}40` }}>🔍 Trace</button>
        </div>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 12, marginBottom: 40 }}>Try: KS-A4F2C8</p>

        {loading && <div style={{ textAlign: "center", padding: 60 }}><div style={{ fontSize: 44, animation: "spin 1.5s linear infinite", display: "inline-block" }}>🔍</div><p style={{ marginTop: 18, color: C.muted }}>Querying blockchain ledger...</p></div>}

        {result && (
          <div style={{ animation: "fadeUp 0.6s ease" }}>
            <div style={{ background: C.bgCard, borderRadius: 20, padding: 26, border: `1px solid ${C.border}`, marginBottom: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>BATCH ID</div>
                  <div style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 700, color: "#A78BFA" }}>{result.id}</div>
                </div>
                <div style={{ background: `${C.teal}18`, border: `1px solid ${C.teal}40`, borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.teal }}>Grade {result.grade}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>AI Certified</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[["🥭 Product", result.product], ["👨‍🌾 Farmer", result.farmer], ["📍 Origin", result.village], ["🔐 Status", "Blockchain Verified ✓"]].map(([k, v]) => (
                  <div key={k} style={{ background: C.bgGlass, borderRadius: 10, padding: "12px 14px" }}>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>{k}</div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            <h3 style={{ marginBottom: 18, fontSize: 17 }}>Journey Timeline</h3>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 2, background: C.border }} />
              {result.steps.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 18, marginBottom: 18, animation: `fadeUp 0.5s ${i * 0.1}s ease both` }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", flexShrink: 0, background: s.done ? `linear-gradient(135deg, ${C.teal}, ${C.tealDark})` : "rgba(255,255,255,0.05)", border: s.done ? "none" : `2px dashed ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: s.done ? `0 0 20px ${C.teal}40` : "none", zIndex: 1 }}>{s.done ? "✓" : "⏳"}</div>
                  <div style={{ background: C.bgGlass, borderRadius: 14, padding: "14px 18px", flex: 1, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>{s.stage}</span>
                      <span style={{ fontSize: 11, color: C.muted }}>{s.date}</span>
                    </div>
                    <div style={{ fontSize: 12, color: C.muted, marginBottom: 3 }}>📍 {s.loc}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{s.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── COMMUNITY ────────────────────────────────────────────────────────────────
const AI_REPLIES = [
  "Based on current satellite data, your region shows NDVI of 0.68 — soil moisture is adequate. Best time to irrigate: early morning (5-7 AM) to minimize evaporation. 🌱",
  "Tomato prices in Nashik are trending upward (+18% from last week). Consider holding stock for 2-3 more days. Current mandi price: ₹28/kg 📈",
  "For powdery mildew on wheat, I recommend Sulfur 80% WP spray — dilute 3g/litre water. Apply early morning. Cost: ₹180-220/kg 🌾",
  "Weather forecast: 8mm rainfall expected Feb 23. No irrigation needed today. Protect onion crops from excess moisture! ⛈️",
];

function CommunityPage({ t }) {
  const [msgs, setMsgs] = useState([{ role: "ai", text: "Hello! I'm your KisanSetu AI assistant. Ask me anything about farming, crops, weather, or market prices!" }]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef();
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    const q = input; setInput(""); setThinking(true);
    setMsgs(m => [...m, { role: "user", text: q }]);
    setTimeout(() => { setMsgs(m => [...m, { role: "ai", text: AI_REPLIES[Math.floor(Math.random() * AI_REPLIES.length)] }]); setThinking(false); }, 2000);
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", padding: "100px 5% 60px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <span style={{ background: `${C.indigo}18`, border: `1px solid ${C.indigo}50`, borderRadius: 50, padding: "6px 18px", fontSize: 11, fontWeight: 700, color: "#C4B5FD", letterSpacing: 2, textTransform: "uppercase" }}>💬 Gemini AI Powered</span>
          <h1 style={{ fontSize: 44, fontFamily: "'Playfair Display', serif", margin: "18px 0 12px" }}>{t.community}</h1>
          <p style={{ color: C.muted }}>{t.communityDesc}</p>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
          {["🌱 Best time to sow wheat?", "💧 How much to irrigate today?", "💰 Today's mandi prices?", "🐛 How to prevent pests?"].map(q => (
            <button key={q} onClick={() => setInput(q)} style={{ ...btn("rgba(255,255,255,0.04)"), border: `1px solid ${C.border}`, color: C.muted, padding: "8px 14px", borderRadius: 50, fontSize: 12 }}>{q}</button>
          ))}
        </div>

        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 22, overflow: "hidden" }}>
          <div style={{ height: 380, overflowY: "auto", padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", animation: "fadeUp 0.3s ease" }}>
                {m.role === "ai" && <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, marginRight: 10 }}>🤖</div>}
                <div style={{ maxWidth: "74%", padding: "12px 16px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: m.role === "user" ? `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})` : "rgba(255,255,255,0.06)", fontSize: 14, lineHeight: 1.65 }}>{m.text}</div>
                {m.role === "user" && <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, marginLeft: 10 }}>👨‍🌾</div>}
              </div>
            ))}
            {thinking && (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.indigo}, ${C.indigoDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🤖</div>
                <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "18px 18px 18px 4px", padding: "12px 16px", display: "flex", gap: 5 }}>
                  {[0, 1, 2].map(d => <div key={d} style={{ width: 7, height: 7, borderRadius: "50%", background: C.indigo, animation: `pulse 1.2s ${d * 0.2}s infinite` }} />)}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div style={{ padding: "14px 20px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 10 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
              placeholder={`Ask in ${Object.keys(T).find(k => T[k] === t) || "English"}...`}
              style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: `1px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", color: "#fff", fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none" }} />
            <button onClick={send} style={{ ...btn(`linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`), padding: "0 22px", fontSize: 18 }}>↑</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AUDIT PAGE ───────────────────────────────────────────────────────────────
const AUDIT_DATA = [
  { id: "AUD-2026-001", farm: "Raju Patil — Nashik", date: "Feb 18, 2026", type: "AI Quality Audit", status: "Passed", score: 94, grade: "A", crop: "🍅 Tomatoes", items: ["Pesticide residue: ✅ Within limits", "Moisture content: ✅ 86%", "Size uniformity: ✅ 91% Grade A", "Color index: ✅ Optimal red"], blockchain: "0xF3A1...B724" },
  { id: "AUD-2026-002", farm: "Lakshmi Devi — Bengaluru", date: "Feb 17, 2026", type: "Compliance Audit", status: "Warning", score: 71, grade: "B+", crop: "🥬 Spinach", items: ["Pesticide residue: ⚠️ Borderline (0.08ppm)", "Moisture content: ✅ 92%", "Leaf damage: ⚠️ 12% affected", "Color: ✅ Deep green"], blockchain: "0xD9B2...A315" },
  { id: "AUD-2026-003", farm: "Harpreet Singh — Amritsar", date: "Feb 15, 2026", type: "Organic Certification", status: "Passed", score: 98, grade: "A+", crop: "🌾 Wheat", items: ["Chemical-free: ✅ Verified", "Soil pH: ✅ 6.8 (Optimal)", "Yield consistency: ✅ 98%", "Storage hygiene: ✅ Excellent"], blockchain: "0xC7D4...E892" },
  { id: "AUD-2026-004", farm: "Vijay Reddy — Solapur", date: "Feb 14, 2026", type: "AI Quality Audit", status: "Failed", score: 44, grade: "C", crop: "🍓 Pomegranate", items: ["Fungal infection: ❌ 23% of batch", "Moisture content: ❌ Low at 78%", "Size uniformity: ❌ Mixed grade", "Storage temp: ❌ Above 22°C"], blockchain: "0xA1E5...F673" },
];

function AuditPage({ t }) {
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");

  const statusColor = (s) => s === "Passed" ? C.teal : s === "Warning" ? C.saffron : C.danger;
  const filtered = filterStatus === "All" ? AUDIT_DATA : AUDIT_DATA.filter(a => a.status === filterStatus);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", padding: "100px 5% 60px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
          <div>
            <span style={{ background: `${"#B45CE0"}18`, border: `1px solid ${"#B45CE0"}50`, borderRadius: 50, padding: "5px 16px", fontSize: 11, fontWeight: 700, color: "#D09CF0", letterSpacing: 2, textTransform: "uppercase" }}>📋 Blockchain-Backed</span>
            <h1 style={{ fontSize: 40, fontFamily: "'Playfair Display', serif", margin: "14px 0 8px" }}>{t.auditTitle}</h1>
            <p style={{ color: C.muted }}>{t.auditDesc}</p>
          </div>
          <button style={{ ...btn(`linear-gradient(135deg, #B45CE0, #9333EA)`), padding: "13px 22px", fontSize: 13, boxShadow: "0 8px 25px rgba(180,92,224,0.35)" }}>📥 Export Report</button>
        </div>

        {/* Summary Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
          {[
            ["Total Audits", "4", "📋", "#B45CE0"],
            ["Passed", "2", "✅", C.teal],
            ["Warnings", "1", "⚠️", C.saffron],
            ["Failed", "1", "❌", C.danger],
          ].map(([label, val, icon, col]) => (
            <div key={label} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 16, padding: "20px", textAlign: "center" }}>
              <span style={{ fontSize: 28 }}>{icon}</span>
              <div style={{ fontSize: 30, fontWeight: 800, color: col, fontFamily: "'Playfair Display', serif", marginTop: 6 }}>{val}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {["All", "Passed", "Warning", "Failed"].map(f => (
            <button key={f} onClick={() => setFilterStatus(f)} style={{ ...btn(filterStatus === f ? `linear-gradient(135deg, #B45CE0, #9333EA)` : "rgba(255,255,255,0.05)"), border: filterStatus === f ? "none" : `1px solid ${C.border}`, padding: "9px 20px", borderRadius: 50, fontSize: 13 }}>{f}</button>
          ))}
        </div>

        {/* Audit List + Detail Panel */}
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {filtered.map((a) => {
              const [hov, setHov] = useState(false);
              const sc = statusColor(a.status);
              return (
                <div key={a.id} onClick={() => setSelected(selected?.id === a.id ? null : a)}
                  onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                  style={{ background: selected?.id === a.id ? `${sc}10` : hov ? "rgba(255,255,255,0.04)" : C.bgCard, border: `1px solid ${selected?.id === a.id ? sc + "55" : hov ? C.border : C.border}`, borderRadius: 18, padding: "20px 22px", cursor: "pointer", transition: "all 0.25s", boxShadow: selected?.id === a.id ? `0 8px 30px ${sc}20` : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div>
                      <div style={{ fontSize: 11, color: C.muted, letterSpacing: 1, marginBottom: 4 }}>{a.id} · {a.date}</div>
                      <div style={{ fontWeight: 700, fontSize: 16, fontFamily: "'Playfair Display', serif" }}>{a.farm}</div>
                    </div>
                    <div style={{ background: `${sc}18`, border: `1px solid ${sc}40`, borderRadius: 8, padding: "5px 12px", fontSize: 12, fontWeight: 700, color: sc }}>{a.status}</div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 24 }}>{a.crop.split(" ")[0]}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: C.muted }}>{a.type}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: sc }}>{a.score}/100</span>
                      </div>
                      <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
                        <div style={{ height: "100%", width: `${a.score}%`, background: `linear-gradient(90deg, ${a.score < 50 ? C.danger : a.score < 75 ? C.saffron : C.teal}, ${a.score < 50 ? "#FF6B6B" : a.score < 75 ? C.saffronLight : "#0AADA2"})`, borderRadius: 3, transition: "width 1s" }} />
                      </div>
                    </div>
                    <div style={{ background: `${sc}18`, border: `1px solid ${sc}40`, borderRadius: 8, padding: "4px 10px", fontSize: 14, fontWeight: 800, color: sc }}>{a.grade}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 26, animation: "fadeUp 0.4s ease", height: "fit-content", position: "sticky", top: 80 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20 }}>Audit Details</h3>
                <button onClick={() => setSelected(null)} style={{ ...btn("rgba(255,255,255,0.07)"), padding: "6px 12px", fontSize: 18, borderRadius: 8 }}>✕</button>
              </div>

              <div style={{ background: `${statusColor(selected.status)}14`, border: `1px solid ${statusColor(selected.status)}40`, borderRadius: 14, padding: "16px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 36 }}>{selected.crop.split(" ")[0]}</span>
                <div>
                  <div style={{ fontSize: 12, color: C.muted }}>{selected.crop.split(" ").slice(1).join(" ")}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: statusColor(selected.status), fontFamily: "'Playfair Display', serif" }}>Grade {selected.grade} · {selected.score}/100</div>
                </div>
              </div>

              <h4 style={{ fontSize: 13, color: C.muted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>Audit Checklist</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
                {selected.items.map((item, i) => (
                  <div key={i} style={{ background: C.bgGlass, borderRadius: 10, padding: "11px 14px", fontSize: 13, display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 16 }}>{item.includes("✅") ? "✅" : item.includes("⚠️") ? "⚠️" : "❌"}</span>
                    <span style={{ color: item.includes("✅") ? C.teal : item.includes("⚠️") ? C.saffron : C.danger }}>{item.replace(/[✅⚠️❌] ?/, "")}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: `${C.indigo}10`, border: `1px solid ${C.indigo}30`, borderRadius: 12, padding: "14px 16px", marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 5 }}>🔐 BLOCKCHAIN HASH</div>
                <div style={{ fontFamily: "monospace", fontSize: 13, color: "#A78BFA" }}>{selected.blockchain}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4 }}>Immutable · Tamper-proof · {selected.date}</div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button style={{ ...btn(`linear-gradient(135deg, #B45CE0, #9333EA)`), flex: 1, padding: "12px", fontSize: 13 }}>📄 Download PDF</button>
                <button style={{ ...btn(C.bgGlass), border: `1px solid ${C.border}`, flex: 1, padding: "12px", fontSize: 13 }}>🔗 Share Certificate</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setActive, t }) {
  return (
    <footer style={{ background: C.bgCard, borderTop: `1px solid ${C.border}`, padding: "50px 5% 28px", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${C.saffron}, ${C.terracotta})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🌿</div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 19 }}>Kisan<span style={{ color: C.saffron }}>Setu</span></span>
            </div>
            <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.7, maxWidth: 260 }}>{t.footerDesc || "Bridging India's farmers with technology, transparency, and fair markets. Built with 💚 for Bharat."}</p>
          </div>
          {[
            { title: t.footerPlatform || "Platform", links: [["Home","Home"], ["AI Lab","AI Lab"], ["Dashboard","Dashboard"], ["Marketplace","Marketplace"], ["Audit","Audit"]] },
            { title: t.footerCompany || "Company", links: [["About Us",null], ["Team",null], ["Investors",null], ["Press",null]] },
            { title: t.footerSupport || "Support", links: [["Help Center",null], ["Contact",null], ["Privacy",null], ["Terms",null]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ marginBottom: 14, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: C.muted }}>{col.title}</h4>
              {col.links.map(([l, action]) => (
                <div key={l} onClick={() => action && setActive(action)}
                  style={{ color: C.muted, fontSize: 13, marginBottom: 9, cursor: action ? "pointer" : "default", transition: "color 0.2s" }}
                  onMouseEnter={e => { if (action) e.target.style.color = C.saffron; }}
                  onMouseLeave={e => { e.target.style.color = C.muted; }}
                >{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>{t.copyright || "© 2026 KisanSetu Technologies Pvt. Ltd. · Made in India 🇮🇳"}</span>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>{t.stack || "React · FastAPI · Gemini AI · Satellite APIs"}</span>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function KisanSetuRoot() {
  const [flow, setFlow] = useState("login");
  const [lang, setLang] = useState("English");
  const [active, setActive] = useState("Home");
  const t = T[lang] || T.English;

  const pageMap = {
    "Home": <HomePage setActive={setActive} t={t} />,
    "AI Lab": <AILabPage t={t} />,
    "Dashboard": <DashboardPage t={t} />,
    "Marketplace": <MarketplacePage t={t} />,
    "Trace": <TracePage t={t} />,
    "Community": <CommunityPage t={t} />,
    "Audit": <AuditPage t={t} />,
    "News": <NewsPage t={t} />,
  };

  return (
    <>
      <style>{globalStyles}</style>
      {flow === "login" && <LoginPage onLogin={() => setFlow("langSelect")} lang={lang} />}
      {flow === "langSelect" && <LangSelectPage onSelect={(l) => { setLang(l); setFlow("app"); }} />}
      {flow === "app" && (
        <div style={{ background: C.bg, minHeight: "100vh" }}>
          <Nav active={active} setActive={setActive} lang={lang} setLang={setLang} onLogout={() => setFlow("login")} t={t} />
          <div key={active} style={{ animation: "fadeUp 0.45s ease" }}>
            {pageMap[active]}
          </div>
          <Footer setActive={setActive} t={t} />
        </div>
      )}
    </>
  );
}
