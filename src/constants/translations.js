export const TRANSLATIONS = {
  en: {
    appName: "HemoClip",
    tagline: "Early Anemia Screening",
    startScreening: "Start Screening",
    selectLanguage: "Select Language",
    selectUser: "Who is being screened?",
    woman: "Woman",
    child: "Child",
    man: "Man",
    selectAge: "Select Age",
    yearsOld: "Years Old",
    continue: "Continue",
    pregnancyStatus: "Pregnancy Status",
    pregnant: "Pregnant",
    notPregnant: "Not Pregnant",

    // Step 1: Symptoms
    symptomsTitle: "Step 1: Symptoms",
    symptomsQuestion: "Do you currently have any of these symptoms?",
    symptoms: {
      fatigue: "Fatigue",
      dizziness: "Dizziness",
      paleSkin: "Pale Skin",
      breathlessness: "Breathlessness",
      none: "No Symptoms Experienced"
    },

    // Step 2: Palm Screening
    palmTitle: "Step 2: Palm Screening",
    palmInstruction: "Place your palm under the device light and capture a clear image.",
    palmCaptureBtn: "Capture Palm Photo",

    // Step 3: Nail Screening
    nailTitle: "Step 3: Nail Screening",
    nailInstruction: "Place your fingernail inside the guide and capture a clear image.",
    nailCaptureBtn: "Capture Nail Photo",

    // Step 4: Eyelid Screening (AI Target)
    eyelidTitle: "Step 4: Eyelid Screening",
    eyelidInstruction: "Pull down the lower eyelid and align it within the guide.",
    eyelidCaptureBtn: "Capture Eyelid Photo",

    // Step 5: AI Analysis
    analysisTitle: "Analyzing blood health...",
    analysisSubtitle: "Running TensorFlow Lite Anemia Model on Eyelid Image",

    // Step 6: Screening Summary & Result
    summaryTitle: "Screening Summary",
    selectedSymptomsLabel: "Selected Symptoms:",
    palmPreviewLabel: "Palm Photo",
    nailPreviewLabel: "Nail Photo",
    eyelidPreviewLabel: "Eyelid Photo (AI Target)",

    result: {
      normal: "Normal",
      normalSub: "Low Anemia Risk",
      high: "High Anemia Risk",
      highSub: "Significant Pallor Detected",
      estHb: "Estimated Hb",
      confidenceLabel: "Confidence Score",
      recommendations: "Health Recommendations",
      scanAgain: "Scan Again",
      recNormal: [
        "Maintain a balanced diet rich in green vegetables and legumes.",
        "Ensure adequate daily water intake.",
        "Routine check-up recommended in 6 months."
      ],
      recHigh: [
        "Urgent: Please visit your nearest Primary Health Centre (PHC) or Medical Officer.",
        "Hemoglobin levels appear low. Blood test (CBC) recommended.",
        "Follow doctor's advice for iron supplements if prescribed."
      ]
    }
  },

  ta: {
    appName: "HemoClip",
    tagline: "ஆரம்பகால இரத்த சோகை பரிசோதனை",
    startScreening: "பரிசோதனையை தொடங்கு",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    selectUser: "யாருக்கு பரிசோதனை செய்யப்படுகிறது?",
    woman: "பெண்",
    child: "குழந்தை",
    man: "ஆண்",
    selectAge: "வயதைத் தேர்ந்தெடுக்கவும்",
    yearsOld: "வயது",
    continue: "தொடரவும்",
    pregnancyStatus: "கர்ப்ப நிலை",
    pregnant: "கர்ப்பிணி",
    notPregnant: "கர்ப்பமாக இல்லை",

    // Step 1: Symptoms
    symptomsTitle: "படி 1: அறிகுறிகள்",
    symptomsQuestion: "தற்போது உங்களுக்கு பின்வரும் அறிகுறிகள் ஏதேனும் உள்ளதா?",
    symptoms: {
      fatigue: "சோர்வு (Fatigue)",
      dizziness: "தலைச்சுற்றல் (Dizziness)",
      paleSkin: "வெளிறிய தோல் (Pale Skin)",
      breathlessness: "மூச்சுத்திணறல் (Breathlessness)",
      none: "அறிகுறிகள் எதுவும் இல்லை"
    },

    // Step 2: Palm Screening
    palmTitle: "படி 2: உள்ளங்கை பரிசோதனை",
    palmInstruction: "உங்கள் உள்ளங்கையை வெளிச்சத்தில் வைத்து தெளிவான படம் எடுக்கவும்.",
    palmCaptureBtn: "உள்ளங்கை படம் எடு",

    // Step 3: Nail Screening
    nailTitle: "படி 3: நகப் பரிசோதனை",
    nailInstruction: "உங்கள் கை நகத்தை வழிகாட்டி சட்டத்திற்குள் வைத்து படம் எடுக்கவும்.",
    nailCaptureBtn: "நகப் படம் எடு",

    // Step 4: Eyelid Screening
    eyelidTitle: "படி 4: கண் இமை பரிசோதனை",
    eyelidInstruction: "கீழ் கண் இமையை கீழே இழுத்து வழிகாட்டியில் சரியாகப் பொருத்தவும்.",
    eyelidCaptureBtn: "கண் இமை படம் எடு",

    // Step 5: AI Analysis
    analysisTitle: "இரத்த ஆரோக்கியம் பகுப்பாய்வு செய்யப்படுகிறது...",
    analysisSubtitle: "கண் இமை படத்தின் மீது AI மாடல் இயங்குகிறது",

    // Step 6: Screening Summary & Result
    summaryTitle: "பரிசோதனை சுருக்கம்",
    selectedSymptomsLabel: "தேர்ந்தெடுக்கப்பட்ட அறிகுறிகள்:",
    palmPreviewLabel: "உள்ளங்கை படம்",
    nailPreviewLabel: "நகப் படம்",
    eyelidPreviewLabel: "கண் இமை படம் (AI உள்ளீடு)",

    result: {
      normal: "சாதாரண நிலை",
      normalSub: "இரத்த சோகை ஆபத்து குறைவு",
      high: "அதிக இரத்த சோகை ஆபத்து",
      highSub: "அதிக வெளிறிய நிலை கண்டறியப்பட்டது",
      estHb: "தோராயமான Hb அளவு",
      confidenceLabel: "நம்பகத்தன்மை மதிப்பெண்",
      recommendations: "சுகாதார ஆலோசனைகள்",
      scanAgain: "மீண்டும் ஸ்கேன் செய்",
      recNormal: [
        "பச்சைக்காய்கறிகள் மற்றும் பருப்பு வகைகளை உணவில் சேர்க்கவும்.",
        "தினமும் தேவையான அளவு தண்ணீர் குடிக்கவும்.",
        "6 மாதங்களுக்கு ஒருமுறை வழக்கமான பரிசோதனை செய்ய பரிந்துரைக்கப்படுகிறது."
      ],
      recHigh: [
        "அவசரம்: தயவுசெய்து அருகிலுள்ள ஆரம்ப சுகாதார நிலையத்தை (PHC) உடனடியாக அணுகவும்.",
        "ஹீமோகுளோபின் அளவு குறைவாக உள்ளது. ரத்தப் பரிசோதனை (CBC) அவசியம்.",
        "மருத்துவரின் ஆலோசனையின்படி இரும்புச்சத்து மாத்திரைகளை உட்கொள்ளவும்."
      ]
    }
  },

  hi: {
    appName: "HemoClip",
    tagline: "प्रारंभिक एनीमिया जांच",
    startScreening: "जांच शुरू करें",
    selectLanguage: "भाषा चुनें",
    selectUser: "किसकी जांच की जा रही है?",
    woman: "महिला",
    child: "बच्चा",
    man: "पुरुष",
    selectAge: "आयु चुनें",
    yearsOld: "वर्ष",
    continue: "आगे बढ़ें",
    pregnancyStatus: "गर्भावस्था की स्थिति",
    pregnant: "गर्भवती",
    notPregnant: "गर्भवती नहीं",

    // Step 1: Symptoms
    symptomsTitle: "चरण 1: लक्षण",
    symptomsQuestion: "क्या आपको इनमें से कोई लक्षण हैं?",
    symptoms: {
      fatigue: "थकान (Fatigue)",
      dizziness: "चक्कर आना (Dizziness)",
      paleSkin: "पीली त्वचा (Pale Skin)",
      breathlessness: "सांस फूलना (Breathlessness)",
      none: "कोई लक्षण नहीं"
    },

    // Step 2: Palm Screening
    palmTitle: "चरण 2: हथेली की जांच",
    palmInstruction: "अपनी हथेली को रोशनी में रखें और स्पष्ट फोटो कैप्चर करें।",
    palmCaptureBtn: "हथेली की फोटो लें",

    // Step 3: Nail Screening
    nailTitle: "चरण 3: नाखून की जांच",
    nailInstruction: "अपने नाखून को गाइड फ्रेम के अंदर रखें और स्पष्ट फोटो लें।",
    nailCaptureBtn: "नाखून की फोटो लें",

    // Step 4: Eyelid Screening
    eyelidTitle: "चरण 4: पलक की जांच",
    eyelidInstruction: "निचली पलक को नीचे खींचें और गाइड के अंदर संरेखित करें।",
    eyelidCaptureBtn: "पलक की फोटो लें",

    // Step 5: AI Analysis
    analysisTitle: "रक्त स्वास्थ्य का विश्लेषण हो रहा है...",
    analysisSubtitle: "पलक की फोटो पर AI मॉडल चलाया जा रहा है",

    // Step 6: Screening Summary & Result
    summaryTitle: "जांच का सारांश",
    selectedSymptomsLabel: "चयनित लक्षण:",
    palmPreviewLabel: "हथेली की फोटो",
    nailPreviewLabel: "नाखून की फोटो",
    eyelidPreviewLabel: "पलक की फोटो (AI इनपुट)",

    result: {
      normal: "सामान्य",
      normalSub: "कम एनीमिया जोखिम",
      high: "उच्च एनीमिया जोखिम",
      highSub: "गंभीर पीलापन पाया गया",
      estHb: "अनुमानित Hb स्तर",
      confidenceLabel: "विश्वास स्कोर",
      recommendations: "स्वास्थ्य परामर्श",
      scanAgain: "पुनः स्कैन करें",
      recNormal: [
        "हरी सब्जियों और दालों से भरपूर संतुलित आहार लें।",
        "पर्याप्त मात्रा में पानी पिएं।",
        "6 महीने में नियमित जांच की सलाह दी जाती है।"
      ],
      recHigh: [
        "अति आवश्यक: कृपया तुरंत नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC) जाएं।",
        "हीमोग्लोबिन स्तर काफी कम प्रतीत होता है। रक्त जांच (CBC) कराएं।",
        "डॉक्टर की सलाह पर आयरन की गोलियां लें।"
      ]
    }
  }
};
