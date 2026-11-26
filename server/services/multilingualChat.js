// Multilingual responses for NEER-TRACE AI Assistant across 20 languages

export function getChatResponse(topic, lang, params = {}) {
  const l = (lang || 'en').toLowerCase();
  const { turb = '1.1', ph = '7.2', tds = '230', pressure = '2.1', risk = 'Low', conf = '94', wqi = '85', status = 'Optimal', loss = '42' } = params;

  const responses = {
    safety: {
      en: `Based on current telemetry, tap turbidity is ${turb} NTU and pH is ${ph}. However, NEER-TRACE AI emphasizes: sensor readings alone indicate physical clarity and distribution conditions, but cannot certify microbiological potability. Laboratory testing (BIS IS 10500) is necessary for drinking-water safety certification.`,
      ta: `தற்போதைய அளவீட்டின்படி, கலங்கல் ${turb} NTU மற்றும் pH ${ph} ஆக உள்ளது. இருப்பினும், சென்சார் அளவீடுகள் நீரின் தெளிவை மட்டுமே காட்டுகின்றன; முழுமையான குடிநீர் பாதுகாப்பை உறுதிப்படுத்த அரசு ஆய்வக சோதனை (BIS IS 10500) கட்டாயம் அவசியம்.`,
      tanglish: `Current telemetry padi turbidity ${turb} NTU and pH ${ph}-la irukku. Aana official lab test (BIS IS 10500) illama direct-aa kudika vendaam. Sensor clarity-ah mattum thaan kaatuthu.`,
      hi: `वर्तमान टेलीमेट्री के अनुसार, नल की टर्बिडिटी ${turb} NTU और pH ${ph} है। हालांकि, सेंसर रीडिंग केवल भौतिक स्पष्टता दर्शाती हैं। पूर्ण पेयजल सुरक्षा के लिए प्रयोगशाला परीक्षण (BIS IS 10500) अनिवार्य है।`,
      te: `ప్రస్తుత కొలతల ప్రకారం, కుళాయి కలకపాటి ${turb} NTU మరియు pH ${ph} గా ఉంది. అయినప్పటికీ, త్రాగునీటి పూర్తి భద్రతకు ప్రభుత్వ ప్రయోగశాల పరీక్ష (BIS IS 10500) తప్పనిసరి.`,
      ml: `നിലവിലെ സെൻസർ വിവരങ്ങൾ പ്രകാരം കലക്കൽ ${turb} NTU, pH ${ph} ആണ്. എന്നാൽ കുടിവെള്ള സുരക്ഷ പൂർണ്ണമായി ഉറപ്പാക്കാൻ അംഗീകൃത ലബോറട്ടറി പരിശോധന (BIS IS 10500) നിർബന്ധമാണ്.`,
      kn: `ಪ್ರಸ್ತುತ ಸೆನ್ಸರ್ ಪ್ರಕಾರ ನಲ್ಲಿಯ ಗಡುಸುತನ ${turb} NTU ಮತ್ತು pH ${ph} ಆಗಿದೆ. ಕುಡಿಯುವ ನೀರಿನ ಸಂಪೂರ್ಣ ಸುರಕ್ಷತೆಗೆ ಅಧಿಕೃತ ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆ (BIS IS 10500) ಕಡ್ಡಾಯವಾಗಿದೆ.`,
      bn: `বর্তমান পরিমাপ অনুযায়ী জলের ঘোলাটে ভাব ${turb} NTU এবং pH ${ph}। তবে পানীয় জলের নিশ্চিত সুরক্ষার জন্য ল্যাব পরীক্ষা (BIS IS 10500) অত্যন্ত আবশ্যক।`,
      mr: `सध्याच्या नोंदीनुसार गढूळपणा ${turb} NTU आणि pH ${ph} आहे. पिण्याच्या पाण्याच्या सुरक्षिततेसाठी प्रयोगशाळा चाचणी (BIS IS 10500) आवश्यक आहे.`,
      gu: `હાલના રીડિંગ મુજબ ટર્બિડિટી ${turb} NTU અને pH ${ph} છે. પીવાના પાણીની સંપૂર્ણ સુરક્ષા માટે પ્રમાણિત લેબ ટેસ્ટ (BIS IS 10500) ફરજિયાત છે.`,
      pa: `ਮੌਜੂਦਾ ਰੀਡਿੰਗ ਅਨੁਸਾਰ ਧੁੰਦਲਾਪਨ ${turb} NTU ਅਤੇ pH ${ph} ਹੈ। ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਪੂਰੀ ਸੁਰੱਖਿਆ ਲਈ ਲੈਬ ਟੈਸਟ (BIS IS 10500) ਜ਼ਰੂਰੀ ਹੈ।`,
      or: `ବର୍ତ୍ତମାନର ତଥ୍ୟ ଅନୁସାରେ ଗୋଳିଆପଣ ${turb} NTU ଏବଂ pH ${ph} ଅଛି। ପିଇବା ପାଣିର ସୁରକ୍ଷା ପାଇଁ ସରକାରୀ ଲ୍ୟାବ୍ ପରୀକ୍ଷା (BIS IS 10500) ବାଧ୍ୟତାମୂଳକ।`,
      ur: `موجودہ ڈیٹا کے مطابق گدلا پن ${turb} NTU اور پی ایچ ${ph} ہے۔ پینے کے پانی کی مکمل حفاظت کی تصدیق کے لیے لیبارٹری ٹیسٹ لازمی ہے۔`,
      es: `Según la telemetría actual, la turbidez es de ${turb} NTU y el pH es ${ph}. La certificación oficial de potabilidad exige pruebas bacteriológicas en laboratorio acreditado (BIS IS 10500).`,
      fr: `D'après la télémétrie, la turbidité est de ${turb} NTU et le pH de ${ph}. Une analyse officielle en laboratoire (BIS IS 10500) reste indispensable pour certifier la potabilité.`,
      de: `Gemäß aktuellen Messungen liegt die Trübung bei ${turb} NTU und der pH-Wert bei ${ph}. Zur Bestätigung der Trinkwassersicherheit sind akkreditierte Labortests (BIS IS 10500) erforderlich.`,
      ar: `وفقاً للقراءات الحالية، فإن العكارة ${turb} NTU والرقم الهيدروجيني ${ph}. الحصول على شهادة رسمية لصلاحية الشرب يتطلب فحصاً مخبرياً معتمداً (BIS IS 10500).`,
      zh: `根据实时遥测读数，当前出水浑浊度为 ${turb} NTU，pH为 ${ph}。传感器仅反映物理透明度指标，正式饮用安全必须通过国家认证实验室微生物与理化检验（BIS IS 10500）。`,
      ja: `最新の測定値では濁度 ${turb} NTU、pH ${ph} です。センサー値は物理的な清澄度を示すものであり、飲用安全の確定には公認試験機関での水質検査 (BIS IS 10500) が必須です。`,
      ko: `현재 관측 결과 탁도는 ${turb} NTU, pH는 ${ph}입니다. 센서 수치만으로는 음용 안전성을 완전히 보증할 수 없으므로 공인 연구소 검사(BIS IS 10500)가 필수적입니다.`,
      pt: `Pela telemetria atual, a turbidez é de ${turb} NTU e o pH é ${ph}. A certificação oficial de potabilidade exige testes laboratoriais credenciados (BIS IS 10500).`
    },
    leak: {
      en: params.isLeaking
        ? `Alert: Potential pipeline breach detected in DMA-04 Section B with pressure at ${pressure} bar. Estimated water loss is ~${loss} kL/day. Inspection team deployed.`
        : `Currently, pipeline pressure is stable at ${pressure} bar and hydraulic mass balance is within normal limits.`,
      ta: params.isLeaking
        ? `எச்சரிக்கை: DMA-04 பிரிவு B குழாயில் கசிவு கண்டறியப்பட்டுள்ளது. அழுத்தம் ${pressure} bar ஆக குறைந்துள்ளது. ஆய்வுக்குழு அனுப்பப்பட்டுள்ளது.`
        : `குழாய் அழுத்தம் ${pressure} bar அளவில் சீராக உள்ளது; நீர் கசிவு எதுவும் கண்டறியப்படவில்லை.`,
      tanglish: params.isLeaking
        ? `Alert: DMA-04 Section B-la pipe leak detect aagirukku. Pressure ${pressure} bar-ku drop aagirukku. Inspection squad poirukanga.`
        : `Pipeline pressure ${pressure} bar-la normal-aa irukku. Leakage ethuvum illa.`,
      hi: params.isLeaking
        ? `चेतावनी: DMA-04 सेक्शन B पाइपलाइन में रिसाव का पता चला है। दबाव गिरकर ${pressure} bar हो गया है। जांच टीम तैनात है।`
        : `वर्तमान में पाइपलाइन दबाव ${pressure} bar पर स्थिर है और कोई रिसाव नहीं है।`,
      te: params.isLeaking
        ? `హెచ్చరిక: DMA-04 సెక్షన్ B పైప్‌లైన్‌లో లీకేజీ గుర్తించబడింది. పీడనం ${pressure} bar కి పడిపోయింది. తనిఖీ బృందం చర్యలు చేపట్టింది.`
        : `పైప్‌లైన్ పీడనం ${pressure} bar వద్ద స్థిరంగా ఉంది మరియు లీకేజీలు లేవు.`,
      ml: params.isLeaking
        ? `മുന്നറിയിപ്പ്: DMA-04 സെക്ഷൻ B പൈപ്പ്‌ലൈനിൽ ചോർച്ച കണ്ടെത്തി. മർദ്ദം ${pressure} bar ആയി കുറഞ്ഞു. അന്വേഷണ സംഘം നടപടി സ്വീകരിക്കുന്നു.`
        : `പൈപ്പ്‌ലൈൻ മർദ്ദം ${pressure} bar എന്ന സാധാരണ നിലയിലാണ്, ചോർച്ചകളൊന്നുമില്ല.`,
      kn: params.isLeaking
        ? `ಎಚ್ಚರಿಕೆ: DMA-04 ವಿಭಾಗ B ಪೈಪ್‌ಲೈನ್‌ನಲ್ಲಿ ಸೋರಿಕೆ ಪತ್ತೆಯಾಗಿದೆ. ಒತ್ತಡ ${pressure} bar ಗೆ ಕುಸಿದಿದೆ. ತಪಾಸಣಾ ತಂಡ ಕಾರ್ಯಪ್ರವೃತ್ತವಾಗಿದೆ.`
        : `ಪೈಪ್‌ಲೈನ್ ಒತ್ತಡ ${pressure} bar ನಲ್ಲಿ ಸ್ಥಿರವಾಗಿದೆ ಮತ್ತು ಸೋರಿಕೆ ಇಲ್ಲ.`,
      bn: params.isLeaking
        ? `সতর্কতা: DMA-04 সেকশন B পাইপলাইনে লিকেজ সনাক্ত হয়েছে। চাপ ${pressure} bar এ নেমে গেছে। তদন্ত দল নিয়োজিত আছে।`
        : `পাইপলাইন চাপ ${pressure} bar এ স্বাভাবিক রয়েছে এবং কোনো লিকেজ নেই।`,
      mr: params.isLeaking
        ? `इशारा: DMA-04 विभाग B पाइपलाइनमध्ये गळती आढळली आहे. दाब ${pressure} bar पर्यंत घसरला आहे. तपास पथक तैनात आहे.`
        : `पाइपलाइन दाब ${pressure} bar वर स्थिर आहे आणि गळती आढळलेली नाही.`,
      gu: params.isLeaking
        ? `ચેતવણી: DMA-04 સેક્શન B પાઇપલાઇનમાં લીકેજ જણાયું છે. દબાણ ઘટીને ${pressure} bar થયું છે. તપાસ ટીમ કાર્યરત છે.`
        : `પાઇપલાઇન દબાણ ${pressure} bar પર સ્થિર છે અને કોઈ લીકેજ નથી.`,
      pa: params.isLeaking
        ? `ਚੇਤਾਵਨੀ: DMA-04 ਸੈਕਸ਼ਨ B ਪਾਈਪਲਾਈਨ ਵਿੱਚ ਲੀਕੇਜ ਮਿਲੀ ਹੈ। ਦਬਾਅ ${pressure} bar ਤੱਕ ਡਿੱਗ ਗਿਆ ਹੈ। ਟੀਮ ਤਾਇਨਾਤ ਹੈ।`
        : `ਪਾਈਪਲਾਈਨ ਦਬਾਅ ${pressure} bar ਤੇ ਸਥਿਰ ਹੈ ਅਤੇ ਕੋਈ ਲੀਕੇਜ ਨਹੀਂ ਹੈ।`,
      or: params.isLeaking
        ? `ସତର୍କତା: DMA-04 ସେକସନ୍ B ପାଇପଲାଇନ୍‌ରେ ଲିକେଜ୍ ଚିହ୍ନଟ ହୋଇଛି। ଚାପ ${pressure} bar କୁ ଖସିଆସିଛି। ତଦନ୍ତ ଦଳ ନିୟୋଜିତ ଅଛନ୍ତି।`
        : `ପାଇପଲାଇନ୍ ଚାପ ${pressure} bar ରେ ସ୍ୱାଭାବିକ ଅଛି ଏବଂ କୌଣସି ଲିକେଜ୍ ନାହିଁ।`,
      ur: params.isLeaking
        ? `الرٹ: ڈی ایم اے 04 سیکشن بی پائپ لائن میں رساؤ کا پتہ چلا ہے۔ پریشر گر کر ${pressure} bar ہو گیا ہے۔ معائنہ کار ٹیم تعینات ہے۔`
        : `پائپ لائن پریشر ${pressure} bar پر مستحکم ہے اور کوئی لیکیج نہیں ہے۔`,
      es: params.isLeaking
        ? `Alerta: Posible fuga en la tubería DMA-04 Sección B con presión en ${pressure} bar. Equipo de inspección desplegado.`
        : `La presión en la red es estable a ${pressure} bar y no se detectan fugas anómalas.`,
      fr: params.isLeaking
        ? `Alerte : Fuite potentielle détectée sur le tronçon DMA-04 Section B (${pressure} bar). Équipe d'intervention déployée.`
        : `La pression du réseau est normale à ${pressure} bar, aucune anomalie détectée.`,
      de: params.isLeaking
        ? `Warnung: Mögliche Leckage in Leitungsabschnitt DMA-04 B festgestellt (${pressure} bar). Das Notfallteam ist vor Ort.`
        : `Der Leitungsdruck ist stabil bei ${pressure} bar, keine signifikanten Verluste.`,
      ar: params.isLeaking
        ? `تنبيه: تم رصد احتمال تسرب في خط أنابيب DMA-04 القطاع B عند ضغط ${pressure} bar. فريق الطوارئ باشر الفحص.`
        : `ضغط خط الأنابيب مستقر عند ${pressure} bar ولا توجد تسربات مسجلة.`,
      zh: params.isLeaking
        ? `告警：DMA-04管网B区段监测到异常水力压降（${pressure} bar），疑似地下爆管渗漏，应急抢修小组已赶赴现场。`
        : `当前输配管网水力平衡正常，末端水压稳定在 ${pressure} bar，无渗漏告警。`,
      ja: params.isLeaking
        ? `警報：DMA-04区間Bの送水管で漏水の疑いが検出されました（水圧 ${pressure} bar）。緊急点検班を急行させています。`
        : `現在、送水管の水圧は ${pressure} bar で安定しており、異常な漏水は見られません。`,
      ko: params.isLeaking
        ? `경보: DMA-04 B구간 관로에서 누수 징후가 감지되었습니다(수압 ${pressure} bar). 긴급 점검반이 출동했습니다.`
        : `현재 관로 수압은 ${pressure} bar로 안정적이며 수력 누수 징후가 없습니다.`,
      pt: params.isLeaking
        ? `Alerta: Possível vazamento detectado no trecho DMA-04 Seção B (${pressure} bar). Equipe técnica em deslocamento.`
        : `Pressão da rede estável em ${pressure} bar, sem vazamentos detectados.`
    },
    prediction: {
      en: `Predictive analytics indicates a '${risk}' future risk profile with ${conf}% confidence. Next 6h tap turbidity forecast is ~${turb} NTU.`,
      ta: `முன்கணிப்பு பகுப்பாய்வு: அடுத்த 6 மணி நேர நீர் கலங்கல் ~${turb} NTU அளவில் இருக்கும். எதிர்கால ஆபத்து நிலை: '${risk}' (${conf}% AI நம்பிக்கை).`,
      tanglish: `Predictive forecast: Next 6 hours-la turbidity ~${turb} NTU irukkum. Future risk level: '${risk}' with ${conf}% confidence.`,
      hi: `पूर्वानुमान विश्लेषण: अगले 6 घंटों में नल की टर्बिडिटी ~${turb} NTU रहने का अनुमान है। भावी जोखिम स्तर: '${risk}' (${conf}% विश्वास)।`,
      te: `ముందస్తు విశ్లేషణ: రాబోయే 6 గంటల్లో కుళాయి కలకపాటి ~${turb} NTU గా ఉండే అవకాశం ఉంది. భవిష్యత్తు ప్రమాద స్థాయి: '${risk}' (${conf}% ఖచ్చితత్వం).`,
      ml: `പ്രവചന വിശകലനം: അടുത്ത 6 മണിക്കൂറിൽ കലക്കൽ ~${turb} NTU ആയിരിക്കും. ഭാവിയിലെ അപകടസാധ്യത: '${risk}' (${conf}% ആത്മവിശ്വാസം).`,
      kn: `ಮುನ್ಸೂಚಕ ವಿಶ್ಲೇಷಣೆ: ಮುಂದಿನ 6 ಗಂಟೆಗಳಲ್ಲಿ ನೀರಿನ ಗಡುಸುತನ ~${turb} NTU ಇರಲಿದೆ. ಅಪಾಯದ ಮಟ್ಟ: '${risk}' (${conf}% ನಿಖರತೆ).`,
      bn: `ভবিষ্যদ্বাণীমূলক বিশ্লেষণ: পরবর্তী ৬ ঘণ্টায় ঘোলাটে ভাব ~${turb} NTU হওয়ার সম্ভাবনা। ঝুঁকি স্তর: '${risk}' (${conf}% আত্মবিশ্বাস)।`,
      mr: `अंदाज विश्लेषण: पुढील ६ तासांत गढूळपणा ~${turb} NTU राहण्याचा अंदाज आहे. जोखीम पातळी: '${risk}' (${conf}% विश्वासार्हता).`,
      gu: `આગાહી વિશ્લેષણ: આગામી ૬ કલાકમાં ટર્બિડિટી ~${turb} NTU રહેવાનો અંદાજ છે. જોખમ સ્તર: '${risk}' (${conf}% વિશ્વાસ).`,
      pa: `ਭਵਿੱਖਬਾਣੀ ਵਿਸ਼ਲੇਸ਼ਣ: ਅਗਲੇ 6 ਘੰਟਿਆਂ ਵਿੱਚ ਧੁੰਦਲਾਪਨ ~${turb} NTU ਰਹਿਣ ਦਾ ਅਨੁਮਾਨ ਹੈ। ਖ਼ਤਰਾ ਪੱਧਰ: '${risk}' (${conf}% ਭਰੋਸਾ)।`,
      or: `ଭବିଷ୍ୟବାଣୀ ବିଶ୍ଳେଷଣ: ଆଗାମୀ ୬ ଘଣ୍ଟାରେ ଗୋଳିଆପଣ ~${turb} NTU ରହିବାର ଅନୁମାନ। ବିପଦ ସ୍ତର: '${risk}' (${conf}% ବିଶ୍ୱସନୀୟତା)।`,
      ur: `پیشین گوئی تجزیہ: اگلے 6 گھنٹوں میں گدلا پن تقریباً ${turb} NTU رہنے کا امکان ہے۔ مستقبل کا خطرہ: '${risk}' (${conf}% اعتماد)۔`,
      es: `La analítica predictiva indica un perfil de riesgo '${risk}' con ${conf}% de confianza. Pronóstico de turbidez a 6h: ~${turb} NTU.`,
      fr: `L'analyse prédictive indique un niveau de risque '${risk}' avec une confiance de ${conf}%. Turbidité prévue à 6h : ~${turb} NTU.`,
      de: `Die prädiktive Analytik zeigt ein '${risk}'-Risikoprofil mit ${conf}% Konfidenz. 6-Stunden-Prognose: ~${turb} NTU.`,
      ar: `التحليلات التنبؤية تشير إلى مستوى خطورة '${risk}' بنسبة ثقة ${conf}%. التوقعات لـ 6 ساعات قادمة: ~${turb} NTU.`,
      zh: `时空滞后预测模型评估显示：未来24小时管网综合水质风险等级为 '${risk}'（模型置信度 ${conf}%），预计未来6小时出水浑浊度为 ~${turb} NTU。`,
      ja: `時系列予測分析：今後24時間の水質リスクプロファイルは「${risk}」（信頼度 ${conf}%）、6時間後の予測濁度は約 ${turb} NTU です。`,
      ko: `AI 시계열 예측 분석: 향후 24시간 수질 위험 수준은 '${risk}'(신뢰도 ${conf}%)이며, 6시간 후 예상 탁도는 약 ${turb} NTU입니다.`,
      pt: `A análise preditiva indica um risco '${risk}' com ${conf}% de confiança. Previsão de turbidez para 6h: ~${turb} NTU.`
    },
    quality: {
      en: `Current Water Quality Index (WQI) is ${wqi}/100 (${status}). Turbidity: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      ta: `குடிநீர் தரக் குறியீடு (WQI): ${wqi}/100 (${status}). கலங்கல்: ${turb} NTU, pH: ${ph}, உப்புத்தன்மை (TDS): ${tds} ppm.`,
      tanglish: `Current Water Quality Index (WQI): ${wqi}/100 (${status}). Turbidity ${turb} NTU, pH ${ph}, TDS ${tds} ppm.`,
      hi: `वर्तमान जल गुणवत्ता सूचकांक (WQI): ${wqi}/100 (${status})। टर्बिडिटी: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm।`,
      te: `ప్రస్తుత నీటి నాణ్యత సూచిక (WQI): ${wqi}/100 (${status}). కలకపాటి: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      ml: `ജലഗുണനിലവാര സൂചിക (WQI): ${wqi}/100 (${status}). കലക്കൽ: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      kn: `ಜಲ ಗುಣಮಟ್ಟ ಸೂಚ್ಯಂಕ (WQI): ${wqi}/100 (${status}). ಗಡುಸುತನ: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      bn: `বর্তমান জল গুণমান সূচক (WQI): ${wqi}/100 (${status})। ঘোলাটে ভাব: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm।`,
      mr: `जल गुणवत्ता निर्देशांक (WQI): ${wqi}/100 (${status}). गढूळपणा: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      gu: `જળ ગુણવત્તા સૂચકાંક (WQI): ${wqi}/100 (${status}). ટર્બિડિટી: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      pa: `ਜਲ ਗੁਣਵੱਤਾ ਸੂਚਕਾਂਕ (WQI): ${wqi}/100 (${status})। ਧੁੰਦਲਾਪਨ: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm ਹੈ।`,
      or: `ଜଳ ଗୁଣବତ୍ତା ସୂଚକାଙ୍କ (WQI): ${wqi}/100 (${status})। ଗୋଳିଆପଣ: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm।`,
      ur: `پانی کے معیار کا اشاریہ (WQI): ${wqi}/100 (${status})۔ گدلا پن: ${turb} NTU، پی ایچ: ${ph}، ٹی ڈی ایس: ${tds} ppm۔`,
      es: `El Índice de Calidad del Agua (WQI) actual es de ${wqi}/100 (${status}). Turbidez: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      fr: `L'Indice de Qualité de l'Eau (WQI) est de ${wqi}/100 (${status}). Turbidité : ${turb} NTU, pH : ${ph}, TDS : ${tds} ppm.`,
      de: `Der Wasserqualitätsindex (WQI) beträgt ${wqi}/100 (${status}). Trübung: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      ar: `مؤشر جودة المياه (WQI) الحالي هو ${wqi}/100 (${status}). العكارة: ${turb} NTU، الرقم الهيدروجيني: ${ph}، الأملاح: ${tds} ppm.`,
      zh: `综合水质健康指数（WQI）评分为 ${wqi}/100（${status}）。实时指标：浊度 ${turb} NTU，pH值 ${ph}，总溶解固形物 ${tds} ppm。`,
      ja: `現在の総合水質指標（WQI）は ${wqi}/100（${status}）です。濁度: ${turb} NTU、pH: ${ph}、TDS: ${tds} ppm。`,
      ko: `현재 종합 수질 지수(WQI)는 ${wqi}/100(${status})입니다. 탁도: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`,
      pt: `O Índice de Qualidade da Água (WQI) atual é de ${wqi}/100 (${status}). Turbidez: ${turb} NTU, pH: ${ph}, TDS: ${tds} ppm.`
    },
    complaint: {
      en: `I can help you lodge a water complaint right now. Please tell me your locality and describe the water problem (e.g. discoloured water, pipe leak, or low pressure).`,
      ta: `நான் உங்கள் குடிநீர் புகாரைப் பதிவு செய்ய தயாராக உள்ளேன். உங்கள் பகுதி மற்றும் பிரச்சனையை (மஞ்சள் நீர், குழாய் உடைப்பு, குறைந்த அழுத்தம்) கூறுங்கள்.`,
      tanglish: `Kandippa complaint register panniduvom! Ungal area name matrum problem-ah sollunga, submit panni tracking ID thararen.`,
      hi: `मैं आपकी पानी की शिकायत दर्ज कर सकता हूँ। कृपया अपना इलाका और समस्या (जैसे गंदा पानी, रिसाव या कम दबाव) बताएं।`,
      te: `నేను మీ నీటి సమస్యపై ఫిర్యాదు నమోదు చేయగలను. దయచేసి మీ ప్రాంతం మరియు సమస్యను తెలియజేయండి.`,
      ml: `നിങ്ങളുടെ പരാതി ഇപ്പോൾ രേഖപ്പെടുത്താം. നിങ്ങളുടെ പ്രദേശവും പ്രശ്നവും വ്യക്തമാക്കുക.`,
      kn: `ನಾನು ನಿಮ್ಮ ನೀರಿನ ದೂರನ್ನು ಈಗಲೇ ದಾಖಲಿಸಬಹುದು. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರದೇಶ ಮತ್ತು ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ.`,
      bn: `আমি আপনার জলের অভিযোগ দায়ের করতে পারি। অনুগ্রহ করে আপনার এলাকা এবং সমস্যাটি বলুন।`,
      mr: `मी तुमची पाण्याची तक्रार लगेच नोंदवू शकतो. कृपया तुमचा परिसर आणि समस्येचे स्वरूप सांगा.`,
      gu: `હું તમારી પાણીની ફરિયાદ હમણાં જ નોંધી શકું છું. કૃપા કરીને તમારો વિસ્તાર અને સમસ્યા જણાવો.`,
      pa: `ਮੈਂ ਤੁਹਾਡੀ ਪਾਣੀ ਦੀ ਸ਼ਿਕਾਇਤ ਹੁਣੇ ਦਰਜ ਕਰ ਸਕਦਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਇਲਾਕਾ ਅਤੇ ਸਮੱਸਿਆ ਦੱਸੋ।`,
      or: `ମୁଁ ବର୍ତ୍ତମାନ ଆପଣଙ୍କ ଜଳ ଅଭିଯୋଗ ଦାଖଲ କରିପାରିବି। ଦୟାକରି ଆପଣଙ୍କ ଅଞ୍ଚଳ ଏବଂ ସମସ୍ୟା ଜଣାନ୍ତୁ।`,
      ur: `میں آپ کی پانی کی شکایت ابھی درج کر سکتا ہوں۔ براہ کرم اپنا علاقہ اور مسئلہ بتائیں۔`,
      es: `Puedo ayudarle a registrar una queja ahora mismo. Indique su zona y describa el problema.`,
      fr: `Je peux enregistrer votre réclamation immédiatement. Précisez votre quartier et le problème rencontré.`,
      de: `Ich kann Ihre Beschwerde jetzt aufnehmen. Bitte nennen Sie Ihren Bezirk und das Problem.`,
      ar: `يمكنني مساعدتك في تسجيل شكوى مياه الآن. يرجى ذكر منطقتك وتفاصيل المشكلة.`,
      zh: `我可协助您立即立案报修。请告诉我您所在的街区名称并描述问题现象（例如：自来水泛黄、管线漏水或水压低）。`,
      ja: `水道トラブルの通報をすぐに受付いたします。お住まいの地域と問題の内容をお知らせください。`,
      ko: `지금 바로 수도 민원을 접수해 드릴 수 있습니다. 거주 지역과 불편 사항(이물질, 누수 등)을 말씀해 주세요.`,
      pt: `Posso registrar sua reclamação agora. Informe seu bairro e descreva o problema.`
    },
    default: {
      en: `I am NEER-TRACE AI Water Assistant. I can explain live water parameters, predict quality trends, detect pipeline leaks, or help lodge water complaints. How may I assist you?`,
      ta: `வணக்கம்! நான் நீர்-டிரேஸ் AI உதவியாளர். குடிநீர் தரம், எதிர்கால கணிப்பு, குழாய் கசிவு மற்றும் புகார்களுக்கு நான் உதவ முடியும். என்ன உதவி வேண்டும்?`,
      tanglish: `Vanakkam! Naan ungal NEER-TRACE AI Assistant. Thanni quality, pressure, leaks, and complaints pathi yethu venaalum kelunga.`,
      hi: `नमस्ते! मैं नीर-ट्रेस AI जल सहायक हूँ। मैं पानी की गुणवत्ता, रिसाव, भविष्य के रुझान और शिकायतों में मदद कर सकता हूँ। मैं आपकी क्या मदद करूँ?`,
      te: `నమస్కారం! నేను నీర్-ట్రేస్ AI వాటర్ అసిస్టెంట్. నీటి నాణ్యత, లీకేజీలు మరియు ఫిర్యాదులపై సమాధానం ఇవ్వగలను.`,
      ml: `നമസ്കാരം! ഞാൻ നീർ-ട്രേസ് AI അസിസ്റ്റന്റാണ്. കുടിവെള്ള ഗുണനിലവാരം, ചോർച്ച, പരാതികൾ എന്നിവയിൽ ഞാൻ സഹായിക്കാം.`,
      kn: `ನಮಸ್ಕಾರ! ನಾನು ನೀರ್-ಟ್ರೇಸ್ AI ಸಹಾಯಕ. ನೀರಿನ ಗುಣಮಟ್ಟ, ಸೋರಿಕೆಗಳು ಮತ್ತು ದೂರುಗಳ ಬಗ್ಗೆ ನಾನು ಉತ್ತರಿಸಬಲ್ಲೆ.`,
      bn: `নমস্কার! আমি নীর-ট্রেস AI সহকারী। জলের গুণমান, পাইপলাইন লিকেজ ও অভিযোগ সংক্রান্ত যেকোনো তথ্যে সাহায্য করতে পারি।`,
      mr: `नमस्कार! मी नीर-ट्रेस AI सहाय्यक आहे. पाण्याची गुणवत्ता, गळती आणि तक्रारींबद्दल माहिती देऊ शकतो.`,
      gu: `નમસ્તે! હું નીર-ટ્રેસ AI વોટર આસિસ્ટન્ટ છું. પાણીની ગુણવत्ता, લીકેજ અને ફરિયાદોમાં મદદ કરી શકું છું.`,
      pa: `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਨੀਰ-ਟਰੇਸ AI ਸਹਾਇਕ ਹਾਂ। ਪਾਣੀ ਦੀ ਗੁਣਵੱਤਾ, ਲੀਕੇਜ ਅਤੇ ਸ਼ਿਕਾਇਤਾਂ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।`,
      or: `ନମସ୍କାର! ମୁଁ ନୀର-ଟ୍ରେସ୍ AI ସହାୟକ। ଜଳ ଗୁଣବତ୍ତା, ଲିକେଜ୍ ଏବଂ ଅଭିଯୋଗ ସମ୍ବନ୍ଧରେ ସାହାଯ୍ୟ କରିପାରିବି।`,
      ur: `خوش آمدید! میں نیر-ٹریس AI واٹر اسسٹنٹ ہوں۔ میں پانی کے معیار، لیکیج اور شکایات کے حل میں مدد کر سکتا ہوں۔`,
      es: `¡Hola! Soy el Asistente NEER-TRACE AI. Puedo explicar lecturas de agua, predecir tendencias o registrar quejas. ¿En qué le ayudo?`,
      fr: `Bonjour ! Je suis l'Assistant NEER-TRACE AI. Je peux expliquer les relevés de qualité, détecter les fuites ou enregistrer vos réclamations.`,
      de: `Hallo! Ich bin Ihr NEER-TRACE KI-Assistent für Wasseranalytik, Leckageerkennung und Bürgerbeschwerden. Wie kann ich helfen?`,
      ar: `مرحباً! أنا المساعد الذكي نير-تريس AI. يمكنني مساعدتك في معرفة جودة المياه، كشف التسربات أو تقديم شكوى.`,
      zh: `您好！我是 NEER-TRACE AI 智能供水管网助手。我能够为您解答实时水质指标、预测未来趋势、侦测管网漏损或协助提交居民报修。请问有什么可以帮助您？`,
      ja: `こんにちは！NEER-TRACE AI 水道インテリジェンスアシスタントです。水質データ、漏水検知、トラブル通報についてご案内します。`,
      ko: `안녕하세요! NEER-TRACE AI 수도 지능형 어시스턴트입니다. 실시간 수질 확인, 누수 감지, 민원 접수를 도와드립니다. 무엇을 도와드릴까요?`,
      pt: `Olá! Sou o Assistente NEER-TRACE AI. Posso explicar dados de água, prever tendências ou registrar reclamações. Como posso ajudar?`
    }
  };

  const topicDict = responses[topic] || responses.default;
  return topicDict[l] || topicDict['en'] || topicDict.default;
}
