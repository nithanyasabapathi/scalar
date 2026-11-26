import { store } from '../data/store.js';
import { fingerprintingEngine } from './fingerprintingEngine.js';

// Multilingual response dictionaries across all 20 supported languages
const responses = {
  alert: {
    hasAlert: {
      en: (cause, advice) => `Alert in your area: ${cause} Recommended investigation: ${advice}`,
      ta: (cause, advice) => `உங்கள் பகுதியில் எச்சரிக்கை: நீர் தரம் அல்லது விநியோகத்தில் மாறுபாடு கண்டறியப்பட்டுள்ளது. ஆய்வுக்குழு அனுப்பப்பட்டுள்ளது.`,
      tanglish: (cause, advice) => `Ungal area-vil water alert irukku: Quality change aagi irukku. Field team inspect panranga.`,
      hi: (cause, advice) => `आपके क्षेत्र में जल चेतावनी: पानी में असामान्य बदलाव देखा गया है। जांच दल को सूचित कर दिया गया है।`,
      te: (cause, advice) => `మీ ప్రాంతంలో నీటి హెచ్చరిక: నీటి నాణ్యతలో అసాధారణ మార్పు గమనించబడింది. తనిఖీ బృందం చర్యలు చేపట్టింది.`,
      ml: (cause, advice) => `നിങ്ങളുടെ പ്രദേശത്ത് ജല മുന്നറിയിപ്പ്: ജലഗുണനിലവാരത്തിൽ അസാധാരണ മാറ്റം കണ്ടെത്തി. അന്വേഷണ സംഘം നടപടി സ്വീകരിക്കുന്നു.`,
      kn: (cause, advice) => `ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ನೀರಿನ ಎಚ್ಚರಿಕೆ: ನೀರಿನ ಗುಣಮಟ್ಟದಲ್ಲಿ ಅಸಹಜ ಬದಲಾವಣೆ ಕಂಡುಬಂದಿದೆ. ತಪಾಸಣಾ ತಂಡವನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ.`,
      bn: (cause, advice) => `আপনার এলাকায় জল সতর্কতা: জলের গুণমানে অস্বাভাবিক পরিবর্তন সনাক্ত করা হয়েছে। তদন্ত দল পাঠানো হয়েছে।`,
      mr: (cause, advice) => `तुमच्या भागात पाणी इशारा: पाण्याच्या गुणवत्तेत असामान्य बदल आढळला आहे. तपास पथक पाठवण्यात आले आहे.`,
      gu: (cause, advice) => `તમારા વિસ્તારમાં પાણી એલર્ટ: પાણીની ગુણવત્તામાં અસામાન્ય ફેરફાર નોંધાયો છે. તપાસ ટીમ મોકલાઈ છે.`,
      pa: (cause, advice) => `ਤੁਹਾਡੇ ਇਲਾਕੇ ਵਿੱਚ ਪਾਣੀ ਦਾ ਅਲਰਟ: ਪਾਣੀ ਦੀ ਗੁਣਵੱਤਾ ਵਿੱਚ ਅਸਾਧਾਰਨ ਬਦਲਾਅ ਦੇਖਿਆ ਗਿਆ ਹੈ। ਜਾਂਚ ਟੀਮ ਭੇਜੀ ਗਈ ਹੈ।`,
      or: (cause, advice) => `ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ଜଳ ସତର୍କତା: ଜଳ ଗୁଣବତ୍ତାରେ ଅସ୍ୱାଭାବିକ ପରିବର୍ତ୍ତନ ଦେଖାଦେଇଛି। ତଦନ୍ତକାରୀ ଦଳ ପଠାଯାଇଛି।`,
      ur: (cause, advice) => `آپ کے علاقے میں پانی کا الرٹ: پانی کے معیار میں غیر معمولی تبدیلی دیکھی گئی ہے۔ تفتیشی ٹیم روانہ کر دی گئی ہے۔`,
      es: (cause, advice) => `Alerta en su área: Se detectó una anomalía en la red de agua. Se ha desplegado el equipo de inspección técnica.`,
      fr: (cause, advice) => `Alerte dans votre secteur : Une anomalie sur le réseau d'eau a été détectée. L'équipe d'inspection est mobilisée.`,
      de: (cause, advice) => `Warnung in Ihrem Gebiet: Eine Unregelmäßigkeit im Wassernetz wurde festgestellt. Das Inspektionsteam wurde alarmiert.`,
      ar: (cause, advice) => `تنبيه في منطقتك: تم رصد تغير غير طبيعي في جودة المياه. فريق التفتيش يقوم بالمتابعة الميدانية.`,
      zh: (cause, advice) => `您所在区域水质预警：供水管网监测到水质异常波动，市政巡检队伍已启动应急排查。`,
      ja: (cause, advice) => `お住まいの地域に警報：水質に異常な変化が検出されました。現場調査チームが対応中です。`,
      ko: (cause, advice) => `해당 지역 수질 경보: 수질 및 공급망에서 이상 변동이 감지되었습니다. 현장 점검팀이 출동했습니다.`,
      pt: (cause, advice) => `Alerta na sua região: Foi detectada uma anomalia na rede de água. A equipe técnica foi acionada.`
    },
    noAlert: {
      en: () => `Good news! There are currently no critical water quality alerts in your sector. Tap turbidity is at nominal levels.`,
      ta: () => `நல்ல செய்தி! உங்கள் பகுதியில் தற்போது எந்த குடிநீர் எச்சரிக்கையும் இல்லை. குடிநீர் விநியோகம் சீராக உள்ளது.`,
      tanglish: () => `Good news! Ungal area-vil ippo entha water alert-um illai. Normal status-la irukku.`,
      hi: () => `अच्छी खबर! आपके क्षेत्र में इस समय कोई जल-गुणवत्ता चेतावनी नहीं है। पानी की आपूर्ति सामान्य है।`,
      te: () => `శుభవార్త! ప్రస్తుతం మీ ప్రాంతంలో ఎలాంటి నీటి హెచ్చరికలు లేవు. నీటి సరఫరా సాధారణంగా ఉంది.`,
      ml: () => `ശുభవಾರ್ത്ത! നിങ്ങളുടെ പ്രദേശത്ത് നിലവിൽ ജല മുന്നറിയിപ്പുകളൊന്നുമില്ല. വിതരണം സാധാരണ നിലയിലാണ്.`,
      kn: () => `ಶುಭ ಸುದ್ದಿ! ಪ್ರಸ್ತುತ ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಯಾವುದೇ ನೀರಿನ ಎಚ್ಚರಿಕೆ ಇಲ್ಲ. ನೀರು ಸರಬರಾಜು ಸಹಜವಾಗಿದೆ.`,
      bn: () => `সুসংবাদ! আপনার এলাকায় বর্তমানে কোনো জল সতর্কতা নেই। জল সরবরাহ সম্পূর্ণ স্বাভাবিক।`,
      mr: () => `आनंदाची बातमी! सध्या तुमच्या भागात कोणताही पाणी इशारा नाही. पाणीपुरवठा सामान्य आहे.`,
      gu: () => `સારા સમાચાર! તમારા વિસ્તારમાં હાલમાં કોઈ પાણી એલર્ટ નથી. પુરવઠો સંપૂર્ણ સામાન્ય છે.`,
      pa: () => `ਚੰਗੀ ਖ਼ਬਰ! ਇਸ ਸਮੇਂ ਤੁਹਾਡੇ ਇਲਾਕੇ ਵਿੱਚ ਪਾਣੀ ਦਾ ਕੋਈ ਅਲਰਟ ਨਹੀਂ ਹੈ। ਸਪਲਾਈ ਆਮ ਵਾਂਗ ਹੈ।`,
      or: () => `ଖୁସି ଖବର! ବର୍ତ୍ତମାନ ଆପଣଙ୍କ ଅଞ୍ଚଳରେ କୌଣସି ଜଳ ସତର୍କତା ନାହିଁ। ଜଳ ଯୋଗାଣ ସ୍ୱାଭାବିକ ଅଛି।`,
      ur: () => `خوشخبری! فی الحال آپ کے علاقے میں پانی کا کوئی الرٹ نہیں ہے۔ پانی کی فراہمی معمول کے مطابق ہے۔`,
      es: () => `¡Buenas noticias! Actualmente no hay alertas críticas de agua en su sector. El suministro es normal.`,
      fr: () => `Bonne nouvelle ! Il n'y a actuellement aucune alerte sur la qualité de l'eau dans votre secteur.`,
      de: () => `Gute Nachrichten! Derzeit gibt es keine Wasserwarnungen in Ihrem Bezirk. Die Versorgung ist stabil.`,
      ar: () => `أخبار جيدة! لا توجد حالياً أي تنبيهات بشأن جودة المياه في منطقتك. الإمدادات تعمل بشكل طبيعي.`,
      zh: () => `好消息！您所在区域当前无水质告警，终端管网水质及供水压力保持在正常基准范围。`,
      ja: () => `朗報です！現在、お住まいの地域に水質警報は発令されていません。水質は基準値内です。`,
      ko: () => `안전합니다! 현재 해당 지역에 발령된 수질 경보가 없으며 정상 수압을 유지하고 있습니다.`,
      pt: () => `Boas notícias! No momento não há alertas de qualidade de água no seu setor. Abastecimento normal.`
    }
  },
  discoloured: {
    en: (turb) => `If your tap water appears yellow or brown, it is typically caused by mineral sediment or sudden pressure changes dislodging pipe deposits (Turbidity: ${turb} NTU). We recommend flushing the tap for 2 minutes and not drinking it directly without lab testing.`,
    ta: (turb) => `குழாய் நீர் மஞ்சள் அல்லது பழுப்பு நிறமாக மாறினால், குழாயில் படிந்த வண்டல் அல்லது அழுக்கு வெளியேறுவது காரணமாக இருக்கலாம் (கலங்கல்: ${turb} NTU). 2 நிமிடங்கள் நீரை ஓடவிட்டு பிறகு பாருங்கள். ஆய்வக சோதனை இல்லாமல் இதை குடிக்க வேண்டாம்.`,
    tanglish: (turb) => `Ungal thanni manjal/brown color-la vantha, pipeline sediment athigam aagirukalam (Current turbidity: ${turb} NTU). 2 mins thanni-ya open panni flush pannunga. Direct-aa kudika vendaam.`,
    hi: (turb) => `यदि पानी पीला या भूरा आ रहा है, तो यह पाइपलाइन में तलछट या दबाव परिवर्तन के कारण हो सकता है (टर्बिडिटी: ${turb} NTU)। 2 मिनट तक पानी बहने दें और प्रयोगशाला परीक्षण के बिना सीधे न पिएं।`,
    te: (turb) => `నీరు పసుపు లేదా గోధుమ రంగులో వస్తుంటే, పైప్‌లైన్‌లోని ఖనిజ అవశేషాలు లేదా పీడన మార్పులు కారణం కావచ్చు (కలకపాటి: ${turb} NTU). 2 నిమిషాలు నీటిని వదిలేయండి, నేరుగా త్రాగవద్దు.`,
    ml: (turb) => `വെള്ളത്തിന് മഞ്ഞയോ തവിട്ടോ നിറമുണ്ടെങ്കിൽ, പൈപ്പിലെ അടിഞ്ഞുകൂടിയ അവശിഷ്ടങ്ങൾ കാരണമാകാം (കലക്കൽ: ${turb} NTU). 2 മിനിറ്റ് ടാപ്പ് തുറന്നു വിടുക, തിളപ്പിക്കാതെ കുടിക്കരുത്.`,
    kn: (turb) => `ನಲ್ಲಿ ನೀರು ಹಳದಿ ಅಥವಾ ಕಂದು ಬಣ್ಣದಲ್ಲಿದ್ದರೆ, ಪೈಪ್‌ನಲ್ಲಿನ ಕೆಸರು ಅಥವಾ ಒತ್ತಡದ ಬದಲಾವಣೆ ಕಾರಣವಾಗಿರಬಹುದು (ಕಲಸುಮೇಲೋಗರ: ${turb} NTU). 2 ನಿಮಿಷ ನೀರನ್ನು ಹರಿಸಿ, ಪರೀಕ್ಷೆ ಇಲ್ಲದೆ ಕುಡಿಯಬೇಡಿ.`,
    bn: (turb) => `যদি জল হলুদ বা বাদামী দেখায়, তবে এটি পাইপলাইনের পলির কারণে হতে পারে (ঘোলাটে ভাব: ${turb} NTU)। ২ মিনিট জল বের করে দিন এবং সরাসরি পান করবেন না।`,
    mr: (turb) => `पाणी पिवळे किंवा तपकिरी येत असल्यास, पाइपलाइनमधील गाळ किंवा दाबातील बदल कारणीभूत असू शकतात (गढूळपणा: ${turb} NTU). २ मिनिटे पाणी वाहू द्या, थेट पिऊ नका.`,
    gu: (turb) => `જો પાણી પીળું કે કથ્થઈ આવતું હોય, તો પાઇપલાઇનમાં જમા થયેલ કાંપ હોઈ શકે છે (ટર્બિડિટી: ${turb} NTU). ૨ મિનિટ પાણી વહેવા દો અને સીધું પીશો નહીં.`,
    pa: (turb) => `ਜੇਕਰ ਪਾਣੀ ਪੀਲਾ ਜਾਂ ਭੂਰਾ ਆ ਰਿਹਾ ਹੈ, ਤਾਂ ਇਹ ਪਾਈਪਲਾਈਨ ਵਿਚਲੀ ਗਾਰ ਕਾਰਨ ਹੋ ਸਕਦਾ ਹੈ (ਧੁੰਦਲਾਪਨ: ${turb} NTU)। 2 ਮਿੰਟ ਪਾਣੀ ਵਗਣ ਦਿਓ, ਸਿੱਧਾ ਨਾ ਪੀਓ।`,
    or: (turb) => `ଯଦି ପାଣି ହଳଦିଆ କିମ୍ବା ବାଦାମୀ ଦେଖାଯାଉଛି, ତେବେ ଏହା ପାଇପ୍‌ରେ ଥିବା ପଙ୍କ ଯୋଗୁଁ ହୋଇପାରେ (ଗୋଳିଆପଣ: ${turb} NTU)। ୨ ମିନିଟ୍ ପାଣି ଛାଡି ଦିଅନ୍ତୁ, ସିଧାସଳଖ ପିଅନ୍ତୁ ନାହିଁ।`,
    ur: (turb) => `اگر پانی پیلا یا بھورا آ رہا ہے تو یہ پائپ لائن میں تلچھٹ کی وجہ سے ہو سکتا ہے (گدلا پن: ${turb} NTU)۔ 2 منٹ پانی بہنے دیں اور لیب ٹیسٹ کے بغیر براہ راست نہ پیئیں۔`,
    es: (turb) => `Si el agua se ve amarilla o marrón, suele deberse a sedimentos minerales o cambios de presión en la tubería (Turbidez: ${turb} NTU). Deje correr el agua 2 minutos y no la consuma directamente sin hervir.`,
    fr: (turb) => `Si votre eau est jaune ou brune, cela provient de dépôts minéraux ou de variations de pression (Turbidité : ${turb} NTU). Laissez couler 2 minutes et évitez de la boire sans ébullition.`,
    de: (turb) => `Gelbliches oder bräunliches Wasser deutet auf gelöste Sedimente durch Druckschwankungen hin (Trübung: ${turb} NTU). Bitte 2 Minuten spülen und nicht direkt ungeprüft trinken.`,
    ar: (turb) => `إذا كان الماء أصفر أو بنياً، فذلك ناتج عن ترسبات معدنية أو تغير في الضغط (العكارة: ${turb} NTU). ننصح بتصريف الصنبور لمدة دقيقتين وعدم شربه مباشرة.`,
    zh: (turb) => `自来水泛黄或呈褐色通常由管网压力突变冲刷内壁沉积物引起（当前浊度：${turb} NTU）。建议先打开水龙头冲洗2分钟，在官方检测前切勿直接生饮。`,
    ja: (turb) => `水道水が黄色または茶色に見える場合、水圧変動による配管内沈殿物の剥離が疑われます（濁度：${turb} NTU）。2分間放水し、直接飲用はお控えください。`,
    ko: (turb) => `수돗물이 노란색 또는 갈색을 띤다면 관로 침전물 배출이 원인일 수 있습니다 (현재 탁도: ${turb} NTU). 2분간 수돗물을 흘려보내고 끓여 드시기 바랍니다.`,
    pt: (turb) => `Se a água parecer amarelada ou marrom, geralmente é causada por sedimentos ou variação de pressão (Turbidez: ${turb} NTU). Deixe correr por 2 minutos e evite beber diretamente.`
  },
  supply: {
    lowPressure: {
      en: (bar) => `Water pressure is currently lower than normal (${bar} bar) due to active distribution maintenance in DMA-04. Pressure is expected to normalize within 2 hours.`,
      ta: (bar) => `உங்கள் பகுதியில் குழாய் அழுத்தம் குறைவாக உள்ளது (${bar} bar). அவசர பராமரிப்பு பணி நடைபெறுகிறது; அடுத்த 2 மணி நேரத்தில் சரியாகும்.`,
      tanglish: (bar) => `Ungal area-la water pressure romba low-va irukku (${bar} bar). Pipeline maintenance nadakuthu, 2 hours-la regular aagidum.`,
      hi: (bar) => `वर्तमान में पानी का दबाव सामान्य से कम (${bar} bar) है। वितरण लाइन में कार्य जारी है, 2 घंटे में आपूर्ति बहाल होगी।`,
      te: (bar) => `ప్రస్తుతం మీ ప్రాంతంలో నీటి పీడనం తక్కువగా ఉంది (${bar} bar). పైప్‌లైన్ నిర్వహణ జరుగుతోంది, 2 గంటల్లో సరిచేయబడుతుంది.`,
      ml: (bar) => `നിലവിൽ ജലമർദ്ദം കുറവാണ് (${bar} bar). അറ്റകുറ്റപ്പണികൾ പുരോഗമിക്കുന്നു, 2 മണിക്കൂറിനുള്ളിൽ പരിഹരിക്കപ്പെടും.`,
      kn: (bar) => `ಪ್ರಸ್ತುತ ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ನೀರಿನ ಒತ್ತಡ ಕಡಿಮೆಯಾಗಿದೆ (${bar} bar). ನಿರ್ವಹಣಾ ಕಾರ್ಯ ಪ್ರಗತಿಯಲ್ಲಿದೆ, 2 ಗಂಟೆಗಳಲ್ಲಿ ಸರಿಯಾಗಲಿದೆ.`,
      bn: (bar) => `বর্তমানে জলের চাপ কম (${bar} bar)। পাইপলাইনে রক্ষণাবেক্ষণ কাজ চলছে, আগামী ২ ঘণ্টার মধ্যে স্বাভাবিক হবে।`,
      mr: (bar) => `सध्या पाण्याचा दाब कमी आहे (${bar} bar). पाइपलाइन दुरुस्ती सुरू असून पुढील २ तासांत पुरवठा सुरळीत होईल.`,
      gu: (bar) => `હાલમાં પાણીનું દબાણ સામાન્ય કરતાં ઓછું છે (${bar} bar). પાઇપલાઇન સમારકામ ચાલી રહ્યું છે, ૨ કલાકમાં સામાન્ય થશે.`,
      pa: (bar) => `ਇਸ ਸਮੇਂ ਪਾਣੀ ਦਾ ਦਬਾਅ ਘੱਟ ਹੈ (${bar} bar)। ਪਾਈਪਲਾਈਨ ਮੁਰੰਮਤ ਚੱਲ ਰਹੀ ਹੈ, 2 ਘੰਟਿਆਂ ਵਿੱਚ ਸਪਲਾਈ ਠੀਕ ਹੋ ਜਾਵੇਗੀ।`,
      or: (bar) => `ବର୍ତ୍ତମାନ ଜଳ ଚାପ କମ୍ ଅଛି (${bar} bar)। ପାଇପଲାଇନ୍ ମରାମତି ଚାଲିଛି, ୨ ଘଣ୍ଟା ମଧ୍ୟରେ ସ୍ୱାଭାବିକ ହେବ।`,
      ur: (bar) => `فی الحال پانی کا دباؤ کم ہے (${bar} bar)۔ پائپ لائن پر کام جاری ہے، اگلے 2 گھنٹوں میں فراہمی معمول پر آ جائے گی۔`,
      es: (bar) => `La presión del agua está por debajo de lo normal (${bar} bar) debido a mantenimiento en el sector. Se normalizará en 2 horas.`,
      fr: (bar) => `La pression d'eau est inférieure à la normale (${bar} bar) en raison de travaux de maintenance. Rétablissement prévu d'ici 2 heures.`,
      de: (bar) => `Der Leitungsdruck ist wegen Wartungsarbeiten derzeit vermindert (${bar} bar). Die Normalisierung wird in ca. 2 Stunden erwartet.`,
      ar: (bar) => `ضغط المياه حالياً أقل من المعتاد (${bar} bar) بسبب أعمال الصيانة في الشبكة. من المتوقع عودة الضغط الطبيعي خلال ساعتين.`,
      zh: (bar) => `当前管网出水压力低于正常水平（${bar} bar），DMA-04区段正在进行管路维护，预计2小时内恢复标准水压。`,
      ja: (bar) => `現在、配水管の点検整備に伴い水圧が低下しています（${bar} bar）。約2時間で通常水圧に復旧する見込みです。`,
      ko: (bar) => `현재 배수관 정비 작업으로 인해 수압이 다소 낮습니다 (${bar} bar). 약 2시간 내로 정상화될 예정입니다.`,
      pt: (bar) => `A pressão da água está abaixo do normal (${bar} bar) devido a manutenção na rede. Normalização prevista em 2 horas.`
    },
    normalPressure: {
      en: (bar) => `Water supply is active. Tap pressure is currently at a healthy ${bar} bar with regular municipal supply.`,
      ta: (bar) => `குடிநீர் விநியோகம் சீராக உள்ளது. குழாய் அழுத்தம் ${bar} bar அளவில் சிறப்பாக உள்ளது.`,
      tanglish: (bar) => `Thanni supply nalla irukku. Pipeline pressure ${bar} bar-la normal-aa irukku.`,
      hi: (bar) => `पानी की आपूर्ति चालू है। दबाव ${bar} bar के साथ बिल्कुल सामान्य है।`,
      te: (bar) => `నీటి సరఫరా చురుకుగా ఉంది. కుళాయి పీడనం ${bar} bar తో ఆరోగ్యకరంగా ఉంది.`,
      ml: (bar) => `കുടിവെള്ള വിതരണം സജീവമാണ്. പൈപ്പ് മർദ്ദം ${bar} bar എന്ന സാധാരണ നിലയിലാണ്.`,
      kn: (bar) => `ನೀರು ಸರಬರಾಜು ಚಾಲ್ತಿಯಲ್ಲಿದೆ. ನಲ್ಲಿಯ ಒತ್ತಡ ${bar} bar ನಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿದೆ.`,
      bn: (bar) => `জল সরবরাহ স্বাভাবিক রয়েছে। চাপ ${bar} bar সহ সন্তোষজনক অবস্থায় আছে।`,
      mr: (bar) => `पाणीपुरवठा सुरळीत सुरू आहे. नळाचा दाब ${bar} bar सह सामान्य आहे.`,
      gu: (bar) => `પાણી પુરવઠો ચાલુ છે. નળનું દબાણ ${bar} bar સાથે સામાન્ય છે.`,
      pa: (bar) => `ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਚਾਲੂ ਹੈ। ਦਬਾਅ ${bar} bar ਨਾਲ ਬਿਲਕੁਲ ਆਮ ਹੈ।`,
      or: (bar) => `ଜଳ ଯୋଗାଣ ସକ୍ରିୟ ଅଛି। ନଳ ଚାପ ${bar} bar ସହିତ ସମ୍ପୂର୍ଣ୍ଣ ସ୍ୱାଭାବିକ ଅଛି।`,
      ur: (bar) => `پانی کی سپلائی فعال ہے۔ نل کا پریشر ${bar} bar کے ساتھ بالکل معمول پر ہے۔`,
      es: (bar) => `El suministro de agua está activo. La presión actual es de ${bar} bar, dentro del rango óptimo.`,
      fr: (bar) => `L'alimentation en eau est active. La pression est stable à ${bar} bar.`,
      de: (bar) => `Die Wasserversorgung ist aktiv. Der Druck liegt bei stabilen ${bar} bar.`,
      ar: (bar) => `إمدادات المياه تعمل بشكل ممتاز. الضغط مستقر عند ${bar} bar.`,
      zh: () => `市政供水运转良好，管网终端实时水压稳定，供水按计划正常调度。`,
      ja: () => `給水は正常に行われており、末端水圧も適正値で安定しています。`,
      ko: () => `수도 공급이 정상 가동 중이며 표준 수압을 안정적으로 유지하고 있습니다.`,
      pt: () => `Abastecimento de água ativo. Pressão estável dentro dos parâmetros normais.`
    }
  },
  report: {
    en: () => `I can help you lodge a water complaint right now. Please specify your area and describe the issue (e.g., discoloured water, pipe leak, or low pressure).`,
    ta: () => `நான் உங்கள் குடிநீர் புகாரைப் பதிவு செய்ய தயாராக உள்ளேன். உங்கள் பகுதி மற்றும் பிரச்சனையை (மஞ்சள் நீர், குழாய் கசிவு, குறைந்த அழுத்தம்) தெளிவாகக் கூறுங்கள்.`,
    tanglish: () => `Kandippa complaint register pannalam! Ungal area name matrum problem-ah sollunga, confirm panni register panniduvom.`,
    hi: () => `मैं आपकी पानी की शिकायत दर्ज कर सकता हूँ। कृपया अपना इलाका और समस्या (जैसे गंदा पानी, रिसाव या कम दबाव) बताएं।`,
    te: () => `నేను మీ నీటి సమస్యపై ఫిర్యాదు నమోదు చేయగలను. దయచేసి మీ ప్రాంతం మరియు సమస్యను తెలియజేయండి.`,
    ml: () => `നിങ്ങളുടെ പരാതി ഇപ്പോൾ രേഖപ്പെടുത്താം. നിങ്ങളുടെ പ്രദേശവും പ്രശ്നവും (ഉദാ: നിറവ്യത്യാസം, ചോർച്ച) വ്യക്തമാക്കുക.`,
    kn: () => `ನಾನು ನಿಮ್ಮ ನೀರಿನ ದೂರನ್ನು ಈಗಲೇ ದಾಖಲಿಸಬಹುದು. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರದೇಶ ಮತ್ತು ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ.`,
    bn: () => `আমি আপনার জলের অভিযোগ দায়ের করতে পারি। অনুগ্রহ করে আপনার এলাকা এবং সমস্যাটি বলুন।`,
    mr: () => `मी तुमची पाण्याची तक्रार लगेच नोंदवू शकतो. कृपया तुमचा परिसर आणि समस्येचे स्वरूप सांगा.`,
    gu: () => `હું તમારી પાણીની ફરિયાદ હમણાં જ નોંધી શકું છું. કૃપા કરીને તમારો વિસ્તાર અને સમસ્યા જણાવો.`,
    pa: () => `ਮੈਂ ਤੁਹਾਡੀ ਪਾਣੀ ਦੀ ਸ਼ਿਕਾਇਤ ਹੁਣੇ ਦਰਜ ਕਰ ਸਕਦਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਇਲਾਕਾ ਅਤੇ ਸਮੱਸਿਆ ਦੱਸੋ।`,
    or: () => `ମୁଁ ବର୍ତ୍ତମାନ ଆପଣଙ୍କ ଜଳ ଅଭିଯୋଗ ଦାଖଲ କରିପାରିବି। ଦୟାକରି ଆପଣଙ୍କ ଅଞ୍ଚଳ ଏବଂ ସମସ୍ୟା ଜଣାନ୍ତୁ।`,
    ur: () => `میں آپ کی پانی کی شکایت ابھی درج کر سکتا ہوں۔ براہ کرم اپنا علاقہ اور مسئلہ واضح کریں۔`,
    es: () => `Puedo ayudarle a registrar una queja ahora mismo. Indique su zona y describa el problema.`,
    fr: () => `Je peux enregistrer votre réclamation immédiatement. Précisez votre quartier et le problème rencontré.`,
    de: () => `Ich kann Ihre Beschwerde jetzt aufnehmen. Bitte nennen Sie Ihren Bezirk und das Problem.`,
    ar: () => `يمكنني مساعدتك في تسجيل شكوى مياه الآن. يرجى ذكر منطقتك وتفاصيل المشكلة.`,
    zh: () => `我可立即协助您提交供水报修工单。请告知您所在的街区及具体问题（如水色发黄、漏水或水压低）。`,
    ja: () => `水道トラブルの通報をすぐに受付いたします。お住まいの地域と問題の内容をお知らせください。`,
    ko: () => `지금 바로 수도 민원을 접수해 드릴 수 있습니다. 지역과 불편 사항(누수, 이물질 등)을 말씀해 주세요.`,
    pt: () => `Posso registrar sua reclamação agora. Informe seu bairro e descreva o problema.`
  },
  status: {
    en: (s, sev) => `Latest monitoring: Turbidity ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, Pressure ${s.pressure} bar. Overall condition: ${sev === 'LOW' ? 'Normal Baseline' : sev + ' Alert'}.`,
    ta: (s, sev) => `தற்போதைய குடிநீர் நிலை: கலங்கல் ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, அழுத்தம் ${s.pressure} bar. ஒட்டுமொத்த நிலை: ${sev === 'LOW' ? 'சாதாரணமாக உள்ளது' : 'எச்சரிக்கை நிலை'}.`,
    tanglish: (s, sev) => `Ippothaya water status: Turbidity ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, pressure ${s.pressure} bar. Network status: ${sev === 'LOW' ? 'Normal-aa irukku' : 'Alert irukku'}.`,
    hi: (s, sev) => `ताज़ा निगरानी स्थिति: टर्बिडिटी ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, दबाव ${s.pressure} bar है। समग्र स्थिति: ${sev === 'LOW' ? 'सामान्य' : 'अलर्ट'}.`,
    te: (s, sev) => `తాజా పర్యవేక్షణ: కలకపాటి ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, పీడనం ${s.pressure} bar. మొత్తం స్థితి: ${sev === 'LOW' ? 'సాధారణం' : 'హెచ్చరిక'}.`,
    ml: (s, sev) => `ഏറ്റവും പുതിയ വിവരങ്ങൾ: കലക്കൽ ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, മർദ്ദം ${s.pressure} bar. നില: ${sev === 'LOW' ? 'സാധാരണം' : 'അലേർട്ട്'}.`,
    kn: (s, sev) => `ಇತ್ತೀಚಿನ ಮೇಲ್ವಿಚಾರಣೆ: ಗಡುಸುತನ ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, ಒತ್ತಡ ${s.pressure} bar. ಸ್ಥಿತಿ: ${sev === 'LOW' ? 'ಸಾಮಾನ್ಯ' : 'ಎಚ್ಚರಿಕೆ'}.`,
    bn: (s, sev) => `সর্বশেষ অবস্থা: ঘোলাটে ভাব ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, চাপ ${s.pressure} bar। সামগ্রিক স্থিতি: ${sev === 'LOW' ? 'স্বাভাবিক' : 'সতর্কতা'}।`,
    mr: (s, sev) => `ताज्या नोंदी: गढूळपणा ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, दाब ${s.pressure} bar. स्थिती: ${sev === 'LOW' ? 'सामान्य' : 'अलर्ट'}.`,
    gu: (s, sev) => `તાજેતરની સ્થિતિ: ટર્બિડિટી ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, દબાણ ${s.pressure} bar. સ્થિતિ: ${sev === 'LOW' ? 'સામાન્ય' : 'એલર્ટ'}.`,
    pa: (s, sev) => `ਤਾਜ਼ਾ ਸਥਿਤੀ: ਧੁੰਦਲਾਪਨ ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, ਦਬਾਅ ${s.pressure} bar ਹੈ। ਸਮੁੱਚੀ ਸਥਿਤੀ: ${sev === 'LOW' ? 'ਆਮ' : 'ਅਲਰਟ'}।`,
    or: (s, sev) => `ସଦ୍ୟତମ ତଥ୍ୟ: ଗୋଳିଆପଣ ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, ଚାପ ${s.pressure} bar। ସ୍ଥିତି: ${sev === 'LOW' ? 'ସ୍ୱାଭାବିକ' : 'ସତର୍କତା'}।`,
    ur: (s, sev) => `تازہ ترین صورتحال: گدلا پن ${s.turbidity} NTU، پی ایچ ${s.ph}، ٹی ڈی ایس ${s.tds} ppm، پریشر ${s.pressure} bar۔ مجموعی حالت: ${sev === 'LOW' ? 'معمول کے مطابق' : 'الرٹ'}۔`,
    es: (s, sev) => `Monitoreo actual: Turbidez ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, Presión ${s.pressure} bar. Estado general: ${sev === 'LOW' ? 'Normal' : 'Alerta ' + sev}.`,
    fr: (s, sev) => `Dernières mesures : Turbidité ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, Pression ${s.pressure} bar. État : ${sev === 'LOW' ? 'Normal' : 'Alerte ' + sev}.`,
    de: (s, sev) => `Aktuelle Werte: Trübung ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, Druck ${s.pressure} bar. Zustand: ${sev === 'LOW' ? 'Normal' : 'Warnung ' + sev}.`,
    ar: (s, sev) => `أحدث قراءات: العكارة ${s.turbidity} NTU، الرقم الهيدروجيني ${s.ph}، الأملاح ${s.tds} ppm، الضغط ${s.pressure} bar. الحالة العامة: ${sev === 'LOW' ? 'طبيعية' : 'تنبيه'}.`,
    zh: (s, sev) => `实时监测读数：浑浊度 ${s.turbidity} NTU，pH值 ${s.ph}，TDS ${s.tds} ppm，末端水压 ${s.pressure} bar。管网综合态势：${sev === 'LOW' ? '基准正常' : sev + ' 预警'}。`,
    ja: (s, sev) => `最新水質測定値：濁度 ${s.turbidity} NTU、pH ${s.ph}、TDS ${s.tds} ppm、水圧 ${s.pressure} bar。総合状態：${sev === 'LOW' ? '正常' : '警報レベル ' + sev}。`,
    ko: (s, sev) => `최신 관측 수치: 탁도 ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, 수압 ${s.pressure} bar. 종합 상태: ${sev === 'LOW' ? '안정' : '경보 ' + sev}.`,
    pt: (s, sev) => `Medições recentes: Turbidez ${s.turbidity} NTU, pH ${s.ph}, TDS ${s.tds} ppm, Pressão ${s.pressure} bar. Condição: ${sev === 'LOW' ? 'Normal' : 'Alerta ' + sev}.`
  },
  clarification: {
    en: () => `I could not clearly catch your question due to background noise or unclear audio. Please repeat or ask about water alerts, discoloured water, or complaints.`,
    ta: () => `மன்னிக்கவும், உங்கள் குரல் தெளிவாகக் கேட்கவில்லை அல்லது பின்னணி இரைச்சல் உள்ளது. தயவுசெய்து கேள்வியை மீண்டும் தெளிவாகக் கேட்கவும்.`,
    tanglish: () => `Sorry, speech clear-aa kekala. Background noise irunthathaala repeat panna mudiyuma? Ungal problem enna?`,
    hi: () => `माफ़ कीजिए, पृष्ठभूमि के शोर या अस्पष्ट आवाज़ के कारण मैं समझ नहीं सका। कृपया अपनी बात दोहराएं।`,
    te: () => `క్షಮించండి, శబ్దం సరిగ్గా వినబడలేదు. దయచేసి మీ ప్రశ్నను మళ్లీ స్పష్టంగా అడగండి.`,
    ml: () => `ക്ഷമിക്കണം, ശബ്ദം വ്യക്തമല്ലായിരുന്നു. ദയവായി നിങ്ങളുടെ ചോദ്യം വീണ്ടും ചോദിക്കുക.`,
    kn: () => `ಕ್ಷಮಿಸಿ, ಹಿನ್ನೆಲೆ ಶಬ್ದದಿಂದಾಗಿ ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಪುನರಾವರ್ತಿಸಿ.`,
    bn: () => `দুঃখিত, পটভূমির শব্দের কারণে কথা স্পষ্ট শোনা যায়নি। অনুগ্রহ করে আপনার প্রশ্নটি পুনরায় বলুন।`,
    mr: () => `क्षमस्व, आवाजातील व्यत्ययामुळे नीट ऐकू आले नाही. कृपया आपला प्रश्न पुन्हा विचारा.`,
    gu: () => `માફ કરશો, અવાજ સ્પષ્ટ સંભળાયો નથી. કૃપા કરીને તમારો પ્રશ્ન ફરીથી બોલો.`,
    pa: () => `ਮਾਫ਼ ਕਰਨਾ, ਆਵਾਜ਼ ਸਾਫ਼ ਨਹੀਂ ਸੁਣ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਸਵਾਲ ਦੁਬਾਰਾ ਬੋਲੋ।`,
    or: () => `ଦୁଃଖିତ, ଶବ୍ଦ ସ୍ପଷ୍ଟ ଶୁଣାଗଲା ନାହିଁ। ଦୟାକରି ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପୁନର୍ବାର ପଚାରନ୍ତୁ।`,
    ur: () => `معذرت، شور کی وجہ سے آواز واضح نہیں تھی۔ براہ کرم اپنی بات دوبارہ دہرائیں۔`,
    es: () => `No pude entender bien debido a ruido de fondo. Por favor, repita su consulta sobre alertas o quejas.`,
    fr: () => `Je n'ai pas bien compris en raison du bruit ambiant. Merci de répéter votre question.`,
    de: () => `Ich konnte Sie wegen Nebengeräuschen nicht genau verstehen. Bitte wiederholen Sie Ihre Frage.`,
    ar: () => `عذراً، لم أتمكن من سماعك بوضوح بسبب الضوضاء. يرجى إعادة طرح سؤالك.`,
    zh: () => `抱歉，由于环境杂音我未能清晰识别您的语音。请重新清晰说出您的问题或直接点击上方快捷问题卡片。`,
    ja: () => `周囲のノイズのため音声を認識できませんでした。もう一度はっきりとお話しください。`,
    ko: () => `주변 소음으로 음성을 명확히 인식하지 못했습니다. 다시 한 번 말씀해 주시기 바랍니다.`,
    pt: () => `Não foi possível compreender com clareza devido a ruídos. Por favor, repita sua pergunta.`
  }
};

export class VoiceIntentEngine {
  process(text, language = 'en') {
    const lang = (language || 'en').toLowerCase();

    if (!text || text.trim().length === 0) {
      return this.formatClarificationResponse(lang);
    }

    const cleaned = text.toLowerCase().trim();
    const currentFingerprint = fingerprintingEngine.analyze();
    const stages = store.getStages();
    const tapStage = stages.find(s => s.id === 'household') || stages[3];

    // Check for greeting or short test inputs
    if (cleaned.length < 3 || /^(uh|um|hello|hi|vanakkam|namaste|test|bonjour|hola|ciao|hallo|marhaba|nihao)$/.test(cleaned)) {
      return this.formatClarificationResponse(lang);
    }

    // Comprehensive multilingual semantic keyword matching
    // 1. Water Quality Alert / Danger / Problem
    const isAlertQuery = /alert|warning|danger|hazard|problem|எச்சரிக்கை|பிரச்சனை|ஆபத்து|alert irukka|chetavani|samasiya|khatra|హెచ్చరిక|ముప్పు|മുന്നറിയിപ്പ്|ಅಪಾಯ|ಎಚ್ಚರಿಕೆ|সতর্কতা|धोका|જોખમ|ਖ਼ਤਰਾ|ବିପଦ|خطرہ|alerta|danger|warnung|تنبيه|预警|警告|警報|경보/.test(cleaned);

    // 2. Discoloured / Yellow / Brown / Muddy Water
    const isDiscolouredQuery = /yellow|brown|dirty|color|colour|muddy|red|sand|மஞ்சள்|பழுப்பு|அழுக்கு|சேறு|manjal|brown|azhukku|peela|bhoora|ganda|mitti|పసుపు|గోధుమ|ಮಂಜಳ|ಮಣ್ಣು|হলুদ|বাদামী|पिवळे|તપખીરી|ਪੀਲਾ|ଭୂରା|হলଦିଆ|پیلا|amarill|jaune|gelb|أصفر|بني|发黄|褐色|黄色|茶色|갈색|노란/.test(cleaned);

    // 3. Supply Interruption / Water Cut / Low Pressure
    const isSupplyQuery = /interrupt|cut|pressure|timing|schedule|flow|supply|వరలేదు|నిలిచి|తடை|varala|supply cut|varuma|band|ruk|rukavat|kam pressure|పీడనం|మർദ്ദം|ఒತ್ತಡ|চাপ|दाब|દબાણ|ਦਬਾਅ|ଚାପ|پریشر|presión|pression|druck|ضغط|水压|断水|水圧|단수|수압/.test(cleaned);

    // 4. Report / Register Complaint
    const isReportQuery = /report|complaint|register|lodge|file|புகார்|பதிவு|complaint pannanum|shikayat|darj|ఫిర్యాదు|പരാതി|ದೂರು|অভিযোগ|तक्रार|ફરિયાଦ|ਸ਼ਿਕਾਇਤ|ଅଭିଯୋଗ|شکایت|queja|réclamation|beschwerde|شكوى|报修|投诉|通報|신고|민원/.test(cleaned);

    // 5. Latest Status / How is water today
    const isStatusQuery = /status|latest|current|quality|reading|today|நிலை|தரம்|இன்று|status enna|tazaa|sthiti|kaisa|పరిస్థితి|നിലവാരം|ಸ್ಥಿತಿ|অবস্থা|स्थिति|સ્થિતિ|ਸਥਿਤੀ|حالت|estado|état|zustand|حالة|状态|水质|状況|상태/.test(cleaned);

    if (isDiscolouredQuery) {
      return this.buildDiscolouredResponse(lang, tapStage);
    } else if (isAlertQuery && !isReportQuery) {
      return this.buildAlertResponse(lang, currentFingerprint);
    } else if (isSupplyQuery && !isReportQuery) {
      return this.buildSupplyResponse(lang, tapStage);
    } else if (isReportQuery) {
      return this.buildReportPromptResponse(lang);
    } else if (isStatusQuery) {
      return this.buildStatusResponse(lang, tapStage, currentFingerprint);
    }

    return this.formatClarificationResponse(lang);
  }

  getLangResponse(category, subkey, lang, ...args) {
    const dict = responses[category]?.[subkey] || responses[category];
    const fn = dict?.[lang] || dict?.['en'] || (() => '');
    return fn(...args);
  }

  buildAlertResponse(lang, fp) {
    const hasAlert = fp.eventType !== 'NOMINAL';
    const subkey = hasAlert ? 'hasAlert' : 'noAlert';
    const text = this.getLangResponse('alert', subkey, lang, fp.rootCauseHypothesis, fp.inspectionAdvice);

    return {
      intent: 'WATER_ALERT_CHECK',
      language: lang,
      response: text,
      details: {
        alertLevel: fp.severity,
        eventType: fp.eventType,
        inspectionAdvice: fp.inspectionAdvice,
        isSimulated: true
      },
      actionSuggested: hasAlert ? 'VIEW_FINGERPRINT' : 'NONE'
    };
  }

  buildDiscolouredResponse(lang, tapStage) {
    const turbidity = tapStage.sensors.turbidity;
    const text = this.getLangResponse('discoloured', null, lang, turbidity);

    return {
      intent: 'DISCOLOURED_WATER_EXPLANATION',
      language: lang,
      response: text,
      details: {
        turbidity: `${turbidity} NTU`,
        recommendation: 'Flush line for 2 minutes. Do not drink without lab verification.'
      },
      actionSuggested: 'REGISTER_COMPLAINT'
    };
  }

  buildSupplyResponse(lang, tapStage) {
    const pressure = tapStage.sensors.pressure;
    const isLow = pressure < 1.2;
    const subkey = isLow ? 'lowPressure' : 'normalPressure';
    const text = this.getLangResponse('supply', subkey, lang, pressure);

    return {
      intent: 'SUPPLY_STATUS_CHECK',
      language: lang,
      response: text,
      details: { pressure: `${pressure} bar`, supplyStatus: isLow ? 'Degraded Pressure' : 'Normal Active' },
      actionSuggested: isLow ? 'REGISTER_COMPLAINT' : 'NONE'
    };
  }

  buildReportPromptResponse(lang) {
    const text = this.getLangResponse('report', null, lang);

    return {
      intent: 'COMPLAINT_INTENT_TRIGGERED',
      language: lang,
      response: text,
      details: { readyForComplaintForm: true },
      actionSuggested: 'OPEN_COMPLAINT_MODAL'
    };
  }

  buildStatusResponse(lang, tapStage, fp) {
    const s = tapStage.sensors;
    const text = this.getLangResponse('status', null, lang, s, fp.severity);

    return {
      intent: 'LATEST_STATUS_SUMMARY',
      language: lang,
      response: text,
      details: s,
      actionSuggested: 'VIEW_DASHBOARD'
    };
  }

  formatClarificationResponse(lang) {
    const text = this.getLangResponse('clarification', null, lang);

    return {
      intent: 'CLARIFICATION_REQUESTED',
      language: lang,
      response: text,
      details: { clarificationNeeded: true },
      actionSuggested: 'RETRY_SPEECH'
    };
  }
}

export const voiceIntentEngine = new VoiceIntentEngine();
