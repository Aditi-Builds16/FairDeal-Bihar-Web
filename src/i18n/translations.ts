import type { Language } from "../types";

export const TRANSLATIONS = {
  hi: {
    brandName: "FairDeal Bihar",
    langToggleLabel: "English",
    navHome: "मुख्य पृष्ठ",
    navCrop: "फसल",
    navBuyers: "खरीदार",
    navResults: "नतीजा",
    resetBtn: "रीसेट करें",
    resetConfirmTitle: "क्या आप पूरा हिसाब साफ़ करना चाहते हैं?",
    resetConfirmDesc: "आपके द्वारा डाली गई फसल, मात्रा और सभी खरीदारों की जानकारी हट जाएगी।",
    resetConfirmYes: "हाँ, सब साफ़ करें",
    resetConfirmCancel: "नहीं, वापस जाएं",

    // Home Page
    heroTagline: "फसल बेचने से पहले सही मुनाफा जानें",
    heroSubtitle:
      "बिहार के किसानों के लिए आसान फसल बेचने का हिसाब। अलग-अलग खरीदारों का भाव, ढुलाई खर्च और कमीशन घटाकर जानें कि किसके पास बेचने में सबसे ज़्यादा शुद्ध मुनाफा है।",
    startCalculation: "हिसाब शुरू करें",
    sampleExample: "नमूना उदाहरण देखें",
    sampleNote: "उदाहरण में 30 क्विंटल धान के दो खरीदारों की तुलना पहले से भरी हुई है।",
    howItWorksTitle: "सिर्फ 3 आसान चरणों में हिसाब करें",
    step1Title: "1. फसल और मात्रा चुनें",
    step1Desc: "अपनी फसल का नाम चुनें और कुल वजन क्विंटल में लिखें।",
    step2Title: "2. खरीदारों के भाव डालें",
    step2Desc: "कम से कम 2 खरीदारों का प्रति क्विंटल भाव, ढुलाई और कमीशन लिखें।",
    step3Title: "3. असली मुनाफा देखें",
    step3Desc: "खर्च काटने के बाद किस खरीदार से सबसे ज़्यादा कमाई होगी, तुरंत जानें।",
    seoInfoTitle: "बिहार किसान फसल मुनाफा कैलकुलेटर क्यों ज़रूरी है?",
    seoInfoBody:
      "अक्सर मंडी में प्रति क्विंटल भाव ज़्यादा दिखता है, लेकिन गाड़ी की ढुलाई और आढ़त/कमीशन कटने के बाद हाथ में कम पैसा आता है। यह किसान फसल भाव कैलकुलेटर बिना किसी उलझन के आपका सही शुद्ध मुनाफा बताता है।",

    // Step indicator
    stepCropLabel: "1. फसल व मात्रा",
    stepBuyersLabel: "2. खरीदार तुलना",
    stepResultsLabel: "3. मुनाफे का नतीजा",

    // Crop Page
    cropPageTitle: "फसल और मात्रा की जानकारी",
    cropPageDesc: "आप कौन सी फसल और कितने क्विंटल बेचना चाहते हैं?",
    cropSelectLabel: "फसल चुनें",
    cropSelectPlaceholder: "-- अपनी फसल चुनें --",
    customCropLabel: "फसल का नाम लिखें",
    customCropPlaceholder: "जैसे: मूंग, खेसारी, सोयाबीन",
    quantityLabel: "फसल की कुल मात्रा (क्विंटल में)",
    quantityPlaceholder: "जैसे: 25",
    quickPickLabel: "तेज़ चुनाव (क्विंटल):",
    quintalUnit: "क्विंटल",
    backBtn: "पीछे जाएं",
    nextToBuyersBtn: "आगे बढ़ें: खरीदारों की तुलना करें",

    // Validation Crop
    errSelectCrop: "कृपया सूची में से अपनी फसल चुनें।",
    errCustomCrop: "कृपया अपनी फसल का नाम लिखें।",
    errInvalidQuantity: "कृपया 0 से ज़्यादा सही मात्रा (क्विंटल में) लिखें।",

    // Buyers Page
    buyersPageTitle: "खरीदारों के भाव और खर्च डालें",
    buyersPageDesc: "कम से कम 2 खरीदारों की तुलना करें। खाली या बिना खर्च वाली जगह 0 रहने दें।",
    buyerHeading: "खरीदार",
    buyerNameLabel: "खरीदार का नाम",
    buyerNamePlaceholder: "जैसे: गाँव का व्यापारी / मंडी आढ़ती",
    pricePerQuintalLabel: "प्रति क्विंटल भाव (₹)",
    pricePlaceholder: "जैसे: 2200",
    transportLabel: "ढुलाई खर्च (₹)",
    commissionLabel: "कमीशन / आढ़त (₹)",
    expenseHint: "कुल खर्च",
    grossRevenueLabel: "कुल बिक्री (खर्च से पहले)",
    netEarningsLabel: "शुद्ध मुनाफा (हाथ में आने वाला पैसा)",
    formulaNote: "शुद्ध मुनाफा = कुल बिक्री − ढुलाई खर्च − कमीशन",
    addBuyerBtn: "+ एक और खरीदार जोड़ें",
    removeBuyerBtn: "हटाएं",
    backToCropBtn: "फसल बदलें",
    viewResultsBtn: "पूरा नतीजा और तुलना देखें",
    liveLeaderPrefix: "अभी सबसे आगे:",
    liveTieMessage: "अभी दोनों/शीर्ष खरीदारों में बराबर मुनाफा है",

    // Validation Buyers
    errBuyerName: "कृपया इस खरीदार का नाम लिखें।",
    errBuyerPrice: "कृपया 0 से ज़्यादा प्रति क्विंटल भाव लिखें।",
    errNegativeValue: "खर्च या भाव 0 से कम (माइनस) नहीं हो सकता।",

    // Results Page
    resultsPageTitle: "फसल बेचने का पूरा हिसाब",
    cropSummaryLabel: "फसल व कुल वजन",
    highestNetBadge: "सबसे ज़्यादा शुद्ध मुनाफा",
    tieBannerTitle: "दोनों खरीदारों में बराबर शुद्ध मुनाफा है!",
    tieBannerDesc: "दोनों विकल्पों से आपके हाथ में एक बराबर पैसा बचेगा:",
    winnerBannerTitle: "सबसे बेहतर विकल्प",
    winnerAdvantageText: "अन्य विकल्प से अधिक शुद्ध मुनाफा",
    grossVsNetReminder:
      "ध्यान दें: 'कुल बिक्री' सिर्फ भाव × क्विंटल है, जबकि 'शुद्ध मुनाफा' ढुलाई और कमीशन काटने के बाद आपके हाथ में बचता है।",
    ratePerQuintalShort: "भाव/क्विंटल",
    totalRevenueShort: "कुल बिक्री (Gross)",
    transportShort: "ढुलाई खर्च",
    commissionShort: "कमीशन खर्च",
    finalNetShort: "अंतिम शुद्ध मुनाफा (Net)",
    differenceLabel: "मुनाफे में अंतर",
    bestChoiceTag: "सबसे अधिक बचत",
    tiedChoiceTag: "बराबरी",
    lessByPrefix: "कम मुनाफा:",
    chartTitle: "खरीदारों की तुलना (बिक्री बनाम शुद्ध मुनाफा)",
    chartLegendNet: "शुद्ध मुनाफा (आपके हाथ में)",
    chartLegendExpenses: "कुल खर्च (ढुलाई + कमीशन)",
    simpleSummaryTitle: "नतीजे की आसान भाषा में व्याख्या",
    editBuyersBtn: "खरीदारों का भाव बदलें",
    editCropBtn: "फसल / मात्रा बदलें",

    // AI Assistant
    aiTitle: "AI कृषि सहायक (सरल हिंदी में समझें)",
    aiSubtitle: "आपके डाले गए आंकड़ों के आधार पर खर्च और मुनाफे का आसान विश्लेषण",
    aiExplainBtn: "AI से पूरा विश्लेषण समझें",
    aiRefreshBtn: "विश्लेषण दोबारा लिखें",
    aiLoading: "आपके हिसाब को आसान शब्दों में तैयार किया जा रहा है...",
    aiWhyBestHeading: "किस खरीदार से ज़्यादा फायदा और क्यों?",
    aiExpenseImpactHeading: "ढुलाई और कमीशन का असर",
    aiQuestionsHeading: "बेचने से पहले खरीदार से ये ज़रूरी सवाल पूछें",
    aiAskLabel: "इस हिसाब से जुड़ा अपना कोई सवाल पूछें",
    aiAskPlaceholder: "जैसे: अगर मंडी वाला ढुलाई आधा कम कर दे तो क्या फर्क पड़ेगा?",
    aiAskBtn: "सवाल पूछें",
    aiSuggestedQ1: "क्या अधिक भाव वाला खरीदार हमेशा बेहतर होता है?",
    aiSuggestedQ2: "मंडी में तौल और नमी की कटौती से कैसे बचें?",
    aiSuggestedQ3: "बराबरी होने पर किसे चुनना सही रहेगा?",
    aiDisclaimerDefault:
      "अस्वीकरण: यह जानकारी केवल आपके द्वारा डाले गए भाव और खर्च पर आधारित है। यह लाइव या सरकारी मंडी रेट नहीं है।",

    footerText:
      "FairDeal Bihar · बिहार के किसानों के लिए सरल मुनाफा कैलकुलेटर · आपका डेटा केवल आपके ब्राउज़र में रहता है",
  },
  en: {
    brandName: "FairDeal Bihar",
    langToggleLabel: "हिंदी",
    navHome: "Home",
    navCrop: "Crop",
    navBuyers: "Buyers",
    navResults: "Results",
    resetBtn: "Reset",
    resetConfirmTitle: "Reset all entered details?",
    resetConfirmDesc: "Your selected crop, quantity, and all buyer offers will be cleared.",
    resetConfirmYes: "Yes, Reset All",
    resetConfirmCancel: "No, Keep Data",

    // Home Page
    heroTagline: "Know your true profit before selling your crop",
    heroSubtitle:
      "A simple crop sale calculator built for farmers in Bihar. Compare buyer rates after deducting transportation and commission so you know who leaves the most money in your hand.",
    startCalculation: "Start Calculation",
    sampleExample: "Try Sample Example",
    sampleNote: "Loads a realistic 30-quintal Paddy example comparing a local trader and a mandi agent.",
    howItWorksTitle: "Calculate in 3 Simple Steps",
    step1Title: "1. Select Crop & Quantity",
    step1Desc: "Pick your crop from the list and enter your harvest weight in quintals.",
    step2Title: "2. Enter Buyer Offers",
    step2Desc: "Add at least 2 buyers with their rate per quintal, transport cost, and commission.",
    step3Title: "3. Compare Net Earnings",
    step3Desc: "See exact take-home profit after expenses and get clear advice in simple language.",
    seoInfoTitle: "Why use an Agricultural Buyer Comparison Calculator?",
    seoInfoBody:
      "A higher quoted price per quintal at a distant market does not always mean higher profit. Transport charges and mandi commission reduce your final income. FairDeal Bihar helps you compare true net earnings clearly before making a deal.",

    // Step indicator
    stepCropLabel: "1. Crop & Quantity",
    stepBuyersLabel: "2. Compare Buyers",
    stepResultsLabel: "3. Profit Results",

    // Crop Page
    cropPageTitle: "Crop & Quantity Details",
    cropPageDesc: "Which crop are you selling and how many quintals?",
    cropSelectLabel: "Select Crop",
    cropSelectPlaceholder: "-- Choose your crop --",
    customCropLabel: "Enter Crop Name",
    customCropPlaceholder: "e.g., Moong, Soybean",
    quantityLabel: "Total Quantity (in Quintals)",
    quantityPlaceholder: "e.g., 25",
    quickPickLabel: "Quick pick (quintals):",
    quintalUnit: "Quintals",
    backBtn: "Back",
    nextToBuyersBtn: "Next: Compare Buyers",

    // Validation Crop
    errSelectCrop: "Please select a crop from the dropdown.",
    errCustomCrop: "Please enter the name of your crop.",
    errInvalidQuantity: "Please enter a valid quantity greater than 0.",

    // Buyers Page
    buyersPageTitle: "Enter Buyer Offers & Expenses",
    buyersPageDesc: "Compare at least 2 buyers. Leave 0 if transport or commission does not apply.",
    buyerHeading: "Buyer",
    buyerNameLabel: "Buyer Name",
    buyerNamePlaceholder: "e.g., Village Trader / Mandi Agent",
    pricePerQuintalLabel: "Price per Quintal (₹)",
    pricePlaceholder: "e.g., 2200",
    transportLabel: "Transportation Cost (₹)",
    commissionLabel: "Commission (₹)",
    expenseHint: "Total Expenses",
    grossRevenueLabel: "Total Revenue (Gross)",
    netEarningsLabel: "Net Earnings (Take-home)",
    formulaNote: "Net Earnings = Total Revenue − Transport Cost − Commission",
    addBuyerBtn: "+ Add Another Buyer",
    removeBuyerBtn: "Remove",
    backToCropBtn: "Edit Crop",
    viewResultsBtn: "View Comparison Results",
    liveLeaderPrefix: "Currently highest:",
    liveTieMessage: "Top buyers are currently tied on net earnings",

    // Validation Buyers
    errBuyerName: "Please enter the buyer's name.",
    errBuyerPrice: "Please enter a price per quintal greater than 0.",
    errNegativeValue: "Prices and expenses cannot be negative.",

    // Results Page
    resultsPageTitle: "Crop Sale Comparison Results",
    cropSummaryLabel: "Crop & Total Quantity",
    highestNetBadge: "Highest Net Earnings",
    tieBannerTitle: "Tie! Both top buyers give the same net earnings",
    tieBannerDesc: "Your final take-home amount is identical with these buyers:",
    winnerBannerTitle: "Best Net Earnings Offer",
    winnerAdvantageText: "more net profit than the next offer",
    grossVsNetReminder:
      "Important: Total Revenue is only Rate × Quintals. Net Earnings is what remains after subtracting transport and commission.",
    ratePerQuintalShort: "Rate / Quintal",
    totalRevenueShort: "Total Revenue (Gross)",
    transportShort: "Transport Cost",
    commissionShort: "Commission",
    finalNetShort: "Final Net Earnings",
    differenceLabel: "Difference vs Best",
    bestChoiceTag: "Highest Net",
    tiedChoiceTag: "Tied",
    lessByPrefix: "Less by:",
    chartTitle: "Visual Comparison (Gross Revenue vs Net Earnings)",
    chartLegendNet: "Net Earnings (Take-home)",
    chartLegendExpenses: "Total Expenses (Transport + Commission)",
    simpleSummaryTitle: "Simple Summary of Your Calculation",
    editBuyersBtn: "Edit Buyer Offers",
    editCropBtn: "Edit Crop / Quantity",

    // AI Assistant
    aiTitle: "AI Farm Advisor (Plain Explanation)",
    aiSubtitle: "Clear breakdown based strictly on the numbers you entered",
    aiExplainBtn: "Explain Calculation with AI",
    aiRefreshBtn: "Refresh Explanation",
    aiLoading: "Preparing a clear explanation of your numbers...",
    aiWhyBestHeading: "Why This Option Gives More Profit",
    aiExpenseImpactHeading: "Impact of Transport & Commission",
    aiQuestionsHeading: "Important Questions to Ask Buyers",
    aiAskLabel: "Ask a question about this calculation",
    aiAskPlaceholder: "e.g., What happens if transport cost is cut in half?",
    aiAskBtn: "Ask AI",
    aiSuggestedQ1: "Is a higher price per quintal always better?",
    aiSuggestedQ2: "What weight or moisture deductions should I check?",
    aiSuggestedQ3: "When offers tie, how should I decide?",
    aiDisclaimerDefault:
      "Note: This guidance explains only the numbers you entered. Buyer rates are not live or verified market prices.",

    footerText:
      "FairDeal Bihar · Farmer Profit Calculator · Your calculation stays in your browser",
  },
} as const;

export function t(language: Language) {
  return TRANSLATIONS[language];
}
