import type en from '../en/samagri';

// हिन्दी — must define every key in ../en/samagri.ts (tsc enforces it).
const samagri: Record<keyof typeof en, string> = {
  // Viewer
  'viewer.title': 'पूजा सामग्री सूची',
  'viewer.open': 'सामग्री सूची देखें',
  'viewer.pages_one': '{count} पृष्ठ',
  'viewer.pages_other': '{count} पृष्ठ',
  'viewer.pageAlt': '{title} की सामग्री सूची, पृष्ठ {page} / {total}',
  'viewer.listAlt': '{title} की सामग्री सूची',
  'viewer.loading': 'सूची खुल रही है…',
  'viewer.loadingPage': 'पृष्ठ {page} / {total} खुल रहा है…',
  'viewer.error': 'सूची यहाँ नहीं दिखाई जा सकी।',
  'viewer.openNewTab': 'नए टैब में खोलें',
  'viewer.updated': '{date} को अपडेट की गई',
  'viewer.none': 'इस पूजा की सामग्री सूची अभी उपलब्ध नहीं है।',
  'viewer.standard': 'पूजा सेवक की मानक सूची',
  'viewer.standardNote': 'इस पूजा में सामान्यतः लगने वाली सामग्री।',
  'viewer.common': 'हर पूजा में ज़रूरी (षट्कर्म के लिए)',
  'viewer.forPuja': 'इस पूजा के लिए',
  'viewer.extra': 'पंडित जी की अतिरिक्त सूची',
  'viewer.zoomHint': 'फ़ोन पर दो उँगलियों से ज़ूम कर सकते हैं।',
  // पूर्ण / संक्षिप्त विधि
  'mode.fullList': 'पूर्ण विधि की सूची',
  'mode.lighterList': 'संक्षिप्त विधि की सूची',
  'mode.fallbackNote': 'यह पंडित जी की पूर्ण विधि की अतिरिक्त सूची है। संक्षिप्त विधि में सामग्री कम लग सकती है।',

  // Service dialog (pandit)
  'svc.list.label': 'आपकी अतिरिक्त सामग्री सूची (वैकल्पिक)',
  'svc.list.hint':
    'परिवारों को पूजा सेवक की मानक सूची अपने आप दिखती है। उसके अलावा कुछ चाहिए तो अपनी सूची जोड़ें: PDF (अधिकतम 20 पृष्ठ) या साफ़ फ़ोटो, अधिकतम 10 MB।',
  'svc.list.choose': 'फ़ाइल चुनें',
  'svc.list.replace': 'सूची बदलें',
  'svc.list.remove': 'सूची हटाएँ',
  'svc.list.removed': 'अतिरिक्त सूची हटा दी गई',
  'svc.list.view': 'देखें',
  'svc.list.selected': 'चुनी गई फ़ाइल: {name}',
  'svc.list.currentPdf_one': 'अभी की सूची: PDF, {count} पृष्ठ',
  'svc.list.currentPdf_other': 'अभी की सूची: PDF, {count} पृष्ठ',
  'svc.list.currentImage': 'अभी की सूची: फ़ोटो',
  'svc.list.uploading': 'सूची अपलोड हो रही है…',
  'svc.list.fullLabel': 'पूर्ण विधि की अतिरिक्त सूची (वैकल्पिक)',
  'svc.lighterList.label': 'संक्षिप्त विधि की अतिरिक्त सूची (वैकल्पिक)',
  'svc.lighterList.hint':
    'संक्षिप्त विधि में कुछ अलग चाहिए तो उसकी सूची दें। PDF (अधिकतम 20 पृष्ठ) या साफ़ फ़ोटो, अधिकतम 10 MB।',
  'svc.kit.title': 'परिवार चाहे तो मैं सारी पूजा सामग्री ला सकता हूँ',
  'svc.kit.hint':
    'यह केवल एक विकल्प है — हर बुकिंग पर परिवार स्वयं तय करेगा कि सामग्री आपसे मँगवानी है या ख़ुद व्यवस्था करनी है। घर पर होने वाली पूजा में ही उपलब्ध। यह राशि पूरी की पूरी आपको मिलती है — इस पर कोई कमीशन नहीं कटता।',
  'svc.kit.price': 'सामग्री का शुल्क (₹)',
  'svc.kit.priceHint': 'मानक सूची और आपकी अतिरिक्त सूची की पूरी सामग्री के लिए। बदलाव केवल नई बुकिंग पर लागू होगा।',
  'svc.kit.pricePlaceholder': 'जैसे 1500',
  'svc.kit.fullPrice': 'पूर्ण विधि की सामग्री का शुल्क (₹)',
  'svc.kit.lighterPrice': 'संक्षिप्त विधि की सामग्री का शुल्क (₹)',
  'svc.kit.lighterPriceHint': 'संक्षिप्त विधि की पूरी सामग्री के लिए। बदलाव केवल नई बुकिंग पर लागू होगा।',
  'svc.kit.lighterPricePlaceholder': 'जैसे 900',
  'svc.err.listType': 'कृपया PDF या फ़ोटो (JPEG, PNG, WebP या HEIC) अपलोड करें।',
  'svc.err.listSize': 'फ़ाइल 10 MB से बड़ी है। कृपया छोटी फ़ाइल चुनें।',
  'svc.err.listPages': 'PDF में 20 से ज़्यादा पृष्ठ हैं। कृपया छोटी सूची अपलोड करें।',
  'svc.err.listEncrypted': 'यह PDF पासवर्ड से सुरक्षित है। कृपया बिना पासवर्ड वाली PDF अपलोड करें।',
  'svc.err.listPdf': 'यह PDF खुल नहीं सकी। कृपया दूसरी PDF या सूची की फ़ोटो अपलोड करें।',
  'svc.err.listImage': 'यह फ़ोटो पढ़ी नहीं जा सकी। कृपया ज़्यादा साफ़ फ़ोटो चुनें।',
  'svc.err.listUnavailable': 'अभी अपलोड नहीं हो पा रहा है। कृपया थोड़ी देर बाद फिर कोशिश करें।',
  'svc.err.kitPrice': 'सामग्री का शुल्क ₹1 से ₹1,00,000 के बीच लिखें।',
  'svc.err.lighterKitPrice': 'संक्षिप्त विधि की सामग्री का शुल्क ₹1 से ₹1,00,000 के बीच लिखें।',

  // Pandit services page
  'services.listPdf_one': 'सामग्री सूची: PDF, {count} पृष्ठ',
  'services.listPdf_other': 'सामग्री सूची: PDF, {count} पृष्ठ',
  'services.listImage': 'सामग्री सूची: फ़ोटो',
  'services.listUpload': 'अतिरिक्त सूची जोड़ें',
  'services.fullListPdf_one': 'पूर्ण विधि की सूची: PDF, {count} पृष्ठ',
  'services.fullListPdf_other': 'पूर्ण विधि की सूची: PDF, {count} पृष्ठ',
  'services.fullListImage': 'पूर्ण विधि की सूची: फ़ोटो',
  'services.lighterListPdf_one': 'संक्षिप्त विधि की सूची: PDF, {count} पृष्ठ',
  'services.lighterListPdf_other': 'संक्षिप्त विधि की सूची: PDF, {count} पृष्ठ',
  'services.lighterListImage': 'संक्षिप्त विधि की सूची: फ़ोटो',
  'services.lighterKitLine': 'संक्षिप्त विधि की सामग्री · {price}',
  'services.kitLine': 'परिवार चाहे तो सामग्री आप लाएँगे · {price}',

  // Public profile
  'profile.kit': 'पंडित जी सारी सामग्री ला सकते हैं · {price} (घर पर पूजा के लिए)',
  'profile.kitBoth':
    'पंडित जी सारी सामग्री ला सकते हैं · पूर्ण विधि {full}, संक्षिप्त विधि {lighter} (घर पर पूजा के लिए)',

  // Booking wizard (family)
  'book.title': 'पूजा सामग्री',
  'book.choice.legend': 'सामग्री की व्यवस्था कौन करेगा?',
  'book.choice.family': 'हम स्वयं व्यवस्था करेंगे',
  'book.choice.familyHint': 'सामग्री सूची देखकर सामान आप ख़ुद ले आएँ — कोई अतिरिक्त शुल्क नहीं।',
  'book.kit.label': 'पूजा सामग्री पंडित जी से मँगवाएँ — {price}',
  'book.kit.hint': 'पंडित जी सूची की सारी सामग्री साथ लाएँगे, आपको कुछ ख़रीदना नहीं पड़ेगा।',
  'book.family': 'सामग्री की व्यवस्था आपका परिवार सूची के अनुसार करेगा।',
  'book.onlineNote': 'ऑनलाइन पूजा में सामग्री की व्यवस्था आपका परिवार करता है।',
  'book.viewList': 'सूची देखें',

  // Money lines
  'price.samagriNote': 'बुकिंग रद्द होने पर सामग्री की राशि भी पूरी लौटा दी जाती है। पूजा संपन्न होने पर यह राशि पूरी पंडित जी को जाती है।',
  'price.samagri': 'पूजा सामग्री (पंडित जी लाएँगे)',

  // Who arranges it
  'by.pandit': 'सामग्री: पंडित जी लाएँगे',
  'by.family': 'सामग्री: परिवार व्यवस्था करेगा',
  'by.panditForPandit': 'सामग्री: आप (पंडित जी) लाएँगे — {price}',
  'by.familyForPandit': 'सामग्री: परिवार व्यवस्था करेगा',
  'by.panditForPanditHint': 'परिवार ने सामग्री का भुगतान कर दिया है। कृपया सूची की सारी सामग्री साथ लेकर जाएँ।',
  'by.viewMyList': 'सामग्री सूची देखें',
  'by.prepareHint': 'कृपया पूजा से पहले सूची की सारी सामग्री तैयार रखें।',
  'by.listLink': 'सामग्री सूची देखें',

  // Pandit booking card money
  'pandit.samagriLine': 'पूजा सामग्री (आप लाएँगे, कोई कमीशन नहीं)',
  'pandit.samagriNote': 'सामग्री की राशि पूरी आपको मिलती है। बुकिंग रद्द होने पर यह परिवार को लौटा दी जाती है।',

  // Dashboard checklist

  // Earnings / admin
  'earnings.samagri': 'आपकी लाई सामग्री',
  'admin.samagri': 'सामग्री (पंडित जी को)',
  'admin.payout': 'भुगतान',
  'admin.inclSamagri': 'सामग्री {amount} सहित',
};

export default samagri;
