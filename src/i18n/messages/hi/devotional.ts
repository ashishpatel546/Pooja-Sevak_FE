import type en from '../en/devotional';

// हिन्दी — must define every key in ../en/devotional.ts (tsc enforces it).
const devotional: Record<keyof typeof en, string> = {
  'meta.title': 'आरती संग्रह: आरती, चालीसा और स्तोत्र हिन्दी में',
  'meta.description':
    'गणेश, लक्ष्मी, दुर्गा, शिव, हनुमान और गायत्री माता की आरती, हनुमान चालीसा, दुर्गा चालीसा, हनुमान अष्टक, बजरंग बाण और अन्य पाठ पूरे पढ़िए, निःशुल्क।',
  'text.metaTitle': '{name}: पूरा पाठ हिन्दी में',
  'text.metaDescription': '{about} पूरा पाठ बड़े और साफ़ अक्षरों में पढ़िए।',
  'breadcrumb': 'आरती संग्रह',
  'title': 'आरती संग्रह',
  'intro': 'नित्य पूजा के लिए आरती, चालीसा और स्तोत्र, पूरे और साफ़ अक्षरों में।',
  'searchLabel': 'आरती, चालीसा और स्तोत्र खोजिए',
  'searchPlaceholder': 'खोजिए, जैसे हनुमान या गणेश',
  'clearSearch': 'खोज मिटाइए',
  'filterLabel': 'प्रकार के अनुसार छाँटिए',
  'kind.all': 'सभी',
  'kind.aarti': 'आरती',
  'kind.chalisa': 'चालीसा',
  'kind.path': 'स्तोत्र और पाठ',
  'noMatch': '“{q}” के लिए कुछ नहीं मिला',
  'noMatchHint': 'देवी-देवता का नाम या कोई छोटा शब्द लिखकर देखिए।',
  'showAll': 'सभी देखिए',
  'loadError': 'आरती संग्रह नहीं खुल सका',
  'loadErrorHint': 'कृपया थोड़ी देर बाद फिर कोशिश कीजिए।',
  'back': 'आरती संग्रह',
  'author': 'रचयिता: {name}',
  'size.label': 'अक्षरों का आकार',
  'size.smaller': 'अक्षर छोटे कीजिए',
  'size.larger': 'अक्षर बड़े कीजिए',
  'variation': 'क्षेत्र और परंपरा के अनुसार शब्दों और पदों में थोड़ा अंतर हो सकता है।',
  'pujas.title': 'इन पूजाओं में यह पाठ होता है',
  'more.title': 'और पढ़िए',
  'puja.title': 'इस पूजा की आरती और पाठ',
  'puja.open': 'अलग पेज पर खोलिए',
};

export default devotional;
