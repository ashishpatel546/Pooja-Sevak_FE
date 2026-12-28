import type { FestivalStoryText } from './types';
import type { FestivalId } from '@/lib/types';

export const STORIES_D: Partial<Record<FestivalId, FestivalStoryText>> = {
  sakat_chauth: {
    hi: {
      story: [
        'माघ कृष्ण चतुर्थी को सकट चौथ कहते हैं; कहीं इसे तिलकुटा चौथ, तिल चौथ या माघी चौथ भी कहा जाता है। साल भर की संकष्टी चतुर्थियों में यह सबसे बड़ी मानी जाती है। इस दिन विघ्नहर्ता श्री गणेश और सकट माता की पूजा होती है, और माताएँ अपनी संतान के सुख और लंबी उम्र के लिए व्रत रखती हैं।',
        'उत्तर भारत में इसकी एक लोक कथा बहुत सुनाई जाती है। एक कुम्हार का आँवा पकता नहीं था, तो किसी ने बलि देने की सलाह दी और बारी एक बुढ़िया के इकलौते बेटे की आई। उस दिन सकट चौथ थी। माँ ने रो-रोकर सकट माता और गणेश जी से प्रार्थना की। सुबह आँवा खोला गया तो बर्तन पक चुके थे और बालक सही-सलामत खेल रहा था।',
        'इसी विश्वास से यह व्रत संकट टालने वाला माना जाता है। गणेश जी को तिल और गुड़ बहुत प्रिय माने जाते हैं, इसलिए इस दिन का भोग और प्रसाद तिल से ही बनता है।',
      ],
      customs: [
        'माताएँ दिन भर निर्जल या फलाहारी व्रत रखती हैं और शाम को सकट की कथा सुनती हैं।',
        'तिल और गुड़ कूटकर तिलकुट बनाया जाता है और गणेश जी को लड्डू व शकरकंद के साथ चढ़ाया जाता है।',
        'कई घरों में तिलकुट का बकरा बनाकर बेटा उसे काटता है, फिर वह प्रसाद के रूप में बँटता है।',
        'चंद्रमा निकलने पर जल, दूध और तिल से अर्घ्य देकर ही व्रत खोला जाता है।',
        'गणेश जी को दूर्वा, रोली और अक्षत चढ़ाकर परिवार के बच्चों के माथे पर तिलक लगाया जाता है।',
      ],
    },
    en: {
      story: [
        'Sakat Chauth falls on the fourth day of the dark half of Magha; it is also called Tilkuta Chauth, Til Chauth or Maghi Chauth. Of all the year’s Sankashti Chaturthis it is held to be the greatest. Shri Ganesh, the remover of obstacles, is worshipped along with Sakat Mata, and mothers fast for their children’s wellbeing and long life.',
        'A folk tale told across North India explains the day. A potter’s kiln would not fire, and he was advised to make a sacrifice; the lot fell on an old woman’s only son. It was Sakat Chauth, and the mother prayed all night to Sakat Mata and Ganesh. When the kiln was opened at dawn, the pots were fired and the boy sat inside, playing and unharmed.',
        'So the fast is believed to turn away misfortune. Sesame and jaggery are held dear to Ganesh, which is why the offerings and prasad of the day are made with til.',
      ],
      customs: [
        'Mothers keep a waterless or fruit-only fast through the day and listen to the Sakat katha in the evening.',
        'Sesame and jaggery are pounded into tilkut and offered to Ganesh with laddoos and sweet potato.',
        'In many homes a goat shaped from tilkut is made, and a son ceremonially cuts it before it is shared.',
        'The fast is broken only after moonrise, with arghya of water, milk and sesame offered to the Moon.',
        'Durva grass, roli and rice are offered to Ganesh, and the children of the house receive a tilak.',
      ],
    },
  },
  mauni_amavasya: {
    hi: {
      story: [
        'माघ मास की अमावस्या को मौनी अमावस्या कहते हैं और इसे साल की सबसे पावन अमावस्याओं में गिना जाता है। माघ का पूरा महीना ही स्नान, दान और तप का महीना माना गया है, और उसकी अमावस्या पर यह पुण्य सबसे बड़ा कहा गया है। इस दिन मौन रहकर स्नान, जप और दान करने की परंपरा है।',
        'नाम के पीछे दो बातें कही जाती हैं। एक यह कि मौन से मन शांत होता है और वाणी का संयम सबसे बड़ा तप है; ‘मौनी’ शब्द मुनि से जुड़ा है। दूसरी, परंपरा के अनुसार सृष्टि के पहले मनुष्य, स्वायंभुव मनु का जन्म इसी दिन हुआ था।',
        'प्रयागराज के माघ मेले में, और कुंभ के वर्ष में, यह दिन सबसे बड़ा स्नान-पर्व होता है। लोक विश्वास है कि इस दिन गंगा का जल अमृत समान हो जाता है, इसलिए लाखों लोग संगम पर डुबकी लगाने पहुँचते हैं।',
      ],
      customs: [
        'सुबह उठकर स्नान होने तक, और कई लोग पूरे दिन, मौन रखते हैं।',
        'गंगा या संगम में स्नान करें; घर पर नहाने के जल में थोड़ा गंगाजल और तिल मिला लें।',
        'तिल, गुड़, अन्न, कंबल और गर्म कपड़ों का दान ज़रूरतमंदों को किया जाता है।',
        'पितरों के लिए जल और तिल से तर्पण किया जाता है, और कई लोग पीपल को जल चढ़ाकर परिक्रमा करते हैं।',
        'माघ मेले में महीना भर संगम तट पर रहकर कल्पवास करने वाले श्रद्धालुओं के लिए यह सबसे बड़ा दिन है।',
      ],
    },
    en: {
      story: [
        'The new moon of Magha is called Mauni Amavasya and is counted among the holiest new moons of the year. The whole month of Magha is set aside for bathing, giving and austerity, and the merit of these is said to be greatest on its Amavasya. The custom is to bathe, pray and give in daan while keeping silence.',
        'Two reasons are given for the name. One is that silence stills the mind, and restraint of speech is a great austerity; the word ‘mauni’ comes from muni, a silent sage. The other is that, by tradition, Swayambhuva Manu, the first human, was born on this day.',
        'At the Magh Mela in Prayagraj, and in a Kumbh year, this is the greatest bathing day of all. Folk belief holds that the Ganga’s water becomes like nectar on this day, and so lakhs of people come to bathe at the Sangam.',
      ],
      customs: [
        'Keep silence from waking until the bath, and many keep it for the whole day.',
        'Bathe in the Ganga or at the Sangam; at home, add a little Gangajal and sesame to the bathwater.',
        'Sesame, jaggery, grain, blankets and warm clothes are given to those in need.',
        'Tarpan of water and sesame is offered to the ancestors, and many pour water at a peepal tree and walk around it.',
        'For the kalpvasis who live a month on the banks of the Sangam during the Magh Mela, this is the greatest day.',
      ],
    },
  },
  ratha_saptami: {
    hi: {
      story: [
        'माघ शुक्ल सप्तमी को रथ सप्तमी मनाई जाती है, जिसे सूर्य जयंती, अचला सप्तमी और आरोग्य सप्तमी भी कहते हैं। माना जाता है कि इसी दिन सूर्यदेव प्रकट हुए थे। मान्यता है कि सात घोड़ों वाला सूर्यदेव का रथ इस दिन से उत्तर की ओर मुड़ता है, और ठिठुरती सर्दी के बाद धूप में गर्माहट लौटने लगती है।',
        'सूर्य को आरोग्य देने वाला देवता माना गया है। भविष्य पुराण में श्रीकृष्ण के पुत्र साम्ब की कथा आती है, जो कुष्ठ रोग से पीड़ित हुए और सूर्य की उपासना से रोगमुक्त हुए। इसीलिए इस दिन सूर्य की पूजा अच्छे स्वास्थ्य की कामना से की जाती है।',
        'रथ सप्तमी के अगले दिन भीष्म अष्टमी आती है, जिसे परंपरा भीष्म पितामह के देह-त्याग का दिन मानती है।',
      ],
      customs: [
        'सूर्योदय से पहले स्नान किया जाता है; दक्षिण और महाराष्ट्र में सिर पर आक (मदार) के सात पत्ते रखकर नहाते हैं।',
        'उगते सूर्य को तांबे के लोटे से लाल फूल, रोली और अक्षत डालकर जल का अर्घ्य दिया जाता है।',
        'आरोग्य की कामना से आदित्य हृदय स्तोत्र या सूर्य के बारह नामों का पाठ किया जाता है।',
        'आँगन में रथ की रंगोली बनती है, और दक्षिण भारत में आँगन में दूध उबालकर उफनने दिया जाता है।',
        'ओडिशा के कोणार्क और आंध्र के अरसवल्ली जैसे सूर्य मंदिरों में इस दिन विशेष उत्सव होता है।',
      ],
    },
    en: {
      story: [
        'Ratha Saptami falls on the seventh day of the bright half of Magha and is also called Surya Jayanti, Achala Saptami and Arogya Saptami. It is held to be the day Surya Dev appeared. His chariot, drawn by seven horses, is said to turn north from this day, and after the deep cold the sunshine begins to grow warm again.',
        'Surya is revered as the giver of health. The Bhavishya Purana tells of Samba, son of Shri Krishna, who was struck by leprosy and was healed by worshipping the Sun. So on this day Surya is worshipped above all with a prayer for good health.',
        'The day after Ratha Saptami is Bhishma Ashtami, which tradition keeps as the day Bhishma gave up his body.',
      ],
      customs: [
        'Bathe before sunrise; in the South and Maharashtra people bathe with seven arka (madar) leaves placed on the head.',
        'Water is offered to the rising Sun from a copper lota, with red flowers, roli and rice.',
        'The Aditya Hridayam or the twelve names of Surya are recited with a prayer for health.',
        'A chariot is drawn in rangoli, and in South India milk is boiled in the courtyard until it overflows.',
        'Sun temples such as Konark in Odisha and Arasavalli in Andhra Pradesh hold special festivities.',
      ],
    },
  },
  sheetala_ashtami: {
    hi: {
      story: [
        'होलिका दहन के आठवें दिन, चैत्र कृष्ण अष्टमी को, माँ शीतला की पूजा होती है; कई परिवार यह पूजा सप्तमी को करते हैं। माँ शीतला को चेचक, ज्वर और गर्मी से होने वाले रोगों से बचाने वाली देवी माना जाता है। उनका रूप गधे पर सवार, हाथ में कलश, झाड़ू, सूप और नीम के पत्ते लिए बताया जाता है, जो सफ़ाई और ठंडक के प्रतीक हैं।',
        'लोक कथा है कि एक बार माँ शीतला बूढ़ी स्त्री के रूप में एक गाँव में आईं। किसी ने अनजाने में उन पर गरम माँड़ डाल दिया और उनका शरीर जलने लगा। तब एक कुम्हारिन ने उन्हें ठंडा जल पिलाया और रात का बासी, ठंडा भोजन खिलाया। माँ प्रसन्न हुईं, और उस घर पर सदा उनकी कृपा रही।',
        'इसीलिए इस दिन माँ को ठंडा, एक दिन पहले बना भोजन चढ़ाया जाता है और घर में चूल्हा नहीं जलता। बदलते मौसम में यह दिन घर-आँगन की सफ़ाई और सेहत का ध्यान रखने की याद भी दिलाता है।',
      ],
      customs: [
        'एक दिन पहले पूरी, पुए, मीठे चावल, बाजरे की रोटी, दही और राबड़ी जैसा भोजन बना लिया जाता है।',
        'पूजा के दिन रसोई में आग नहीं जलती और गरम खाना या पेय नहीं लिया जाता।',
        'सुबह महिलाएँ शीतला माता के मंदिर जाकर ठंडा जल, हल्दी, रोली और बासी भोजन का भोग चढ़ाती हैं।',
        'चढ़ाए जल में से थोड़ा घर लाकर आँखों और घर के कोनों में छिड़का जाता है।',
        'राजस्थान में चाकसू और हरियाणा में गुरुग्राम के शीतला माता मंदिर में इस दिन बड़ा मेला लगता है।',
      ],
    },
    en: {
      story: [
        'On Chaitra Krishna Ashtami, eight days after Holika Dahan, Maa Sheetala is worshipped; many families keep it on the Saptami instead. She is the Goddess believed to protect against smallpox, fevers and the illnesses of the hot season. She is described riding a donkey, holding a pot of water, a broom, a winnowing fan and neem leaves, all signs of cleanliness and coolness.',
        'A folk tale says Maa Sheetala once came to a village as an old woman. Someone unknowingly poured hot rice water over her, and her body began to burn. A potter’s wife gave her cool water to drink and fed her the cold food left from the night before. The Goddess was pleased, and her grace stayed on that home.',
        'So on this day she is offered cool food cooked the day before, and no fire is lit in the kitchen. Coming as the season turns, the day is also a reminder to keep home and courtyard clean and to look after health.',
      ],
      customs: [
        'The day before, the family cooks puris, puas, sweet rice, bajra roti, curd and rabri.',
        'On the day of the puja no fire is lit in the kitchen, and nothing hot is eaten or drunk.',
        'In the morning women visit the Sheetala Mata temple and offer cool water, haldi, roli and the stale food as bhog.',
        'A little of the offered water is brought home and touched to the eyes and sprinkled in the corners of the house.',
        'Large fairs are held at the Sheetala Mata temples of Chaksu in Rajasthan and Gurugram in Haryana.',
      ],
    },
  },
  parshuram_jayanti: {
    hi: {
      story: [
        'वैशाख शुक्ल तृतीया को भगवान विष्णु के छठे अवतार भगवान परशुराम का जन्मोत्सव मनाया जाता है; यही तिथि अक्षय तृतीया भी है। वे भृगु वंश के महर्षि जमदग्नि और माता रेणुका के पुत्र थे। कठोर तप से उन्होंने भगवान शिव को प्रसन्न किया और उनसे परशु पाया, इसी से उनका नाम परशुराम पड़ा।',
        'महाभारत और पुराणों में कथा है कि राजा कार्तवीर्य अर्जुन ने जमदग्नि ऋषि के आश्रम से कामधेनु गाय छीन ली। परशुराम ने उस अत्याचारी राजा का अंत किया। बाद में जब बदले में उनके पिता का वध हुआ, तो उन्होंने अधर्मी राजाओं के विरुद्ध लंबा युद्ध छेड़ा और जीती हुई पृथ्वी महर्षि कश्यप को दान कर दी।',
        'परशुराम को चिरंजीवी माना जाता है, यानी वे आज भी पृथ्वी पर तप कर रहे हैं। महाभारत में वे भीष्म, द्रोणाचार्य और कर्ण के गुरु के रूप में आते हैं। परंपरा कहती है कि कोंकण और केरल का तट उन्होंने समुद्र से निकाला था।',
      ],
      customs: [
        'भक्त दिन में व्रत रखते हैं और संध्या को भगवान परशुराम की प्रतिमा या चित्र की पूजा करते हैं।',
        'पूजा में चंदन, तुलसी, पीले फूल और फल चढ़ाए जाते हैं, और उनकी कथा पढ़ी-सुनी जाती है।',
        'उत्तर भारत के कई शहरों में परशुराम जी की झाँकी के साथ शोभा यात्राएँ निकलती हैं।',
        'अक्षय तृतीया के साथ पड़ने से इस दिन जल से भरे घड़े, अन्न और सत्तू का दान भी किया जाता है।',
        'कोंकण, केरल और कर्नाटक के तट पर स्थित परशुराम मंदिरों में इस दिन विशेष पूजा होती है।',
      ],
    },
    en: {
      story: [
        'Vaishakha Shukla Tritiya, the same day as Akshaya Tritiya, is kept as the birth of Bhagwan Parshuram, the sixth avatar of Vishnu. He was the son of Sage Jamadagni of the Bhrigu line and Mother Renuka. Through fierce penance he pleased Lord Shiva and received from him the parashu, the axe that gave him his name.',
        'The Mahabharata and the Puranas tell how King Kartavirya Arjuna seized the wish-giving cow Kamadhenu from Jamadagni’s hermitage. Parshuram ended that tyrant king. When his father was later killed in revenge, Parshuram waged a long war against unrighteous kings, and gave the earth he had won to Sage Kashyapa.',
        'Parshuram is counted among the chiranjeevis, the deathless ones still said to live in penance on earth. In the Mahabharata he appears as the teacher of Bhishma, Drona and Karna. By tradition, he reclaimed the coast of Konkan and Kerala from the sea.',
      ],
      customs: [
        'Devotees fast through the day and worship an image or picture of Bhagwan Parshuram in the evening.',
        'Sandalwood, tulsi, yellow flowers and fruit are offered, and his story is read aloud.',
        'In many North Indian towns, processions carrying a tableau of Parshuram go through the streets.',
        'Since the day is also Akshaya Tritiya, pots of water, grain and sattu are given in daan.',
        'Parshuram temples along the coasts of Konkan, Karnataka and Kerala hold special worship.',
      ],
    },
  },
  sita_navami: {
    hi: {
      story: [
        'वैशाख शुक्ल नवमी को माँ सीता का प्राकट्य दिवस मनाया जाता है, जिसे जानकी जयंती भी कहते हैं; कुछ परंपराएँ, ख़ासकर मिथिला में, जानकी जयंती फाल्गुन कृष्ण अष्टमी को भी मनाती हैं। जैसे चैत्र की नवमी श्रीराम की है, वैसे ही वैशाख की नवमी माँ सीता की मानी जाती है।',
        'वाल्मीकि रामायण में राजा जनक स्वयं बताते हैं कि यज्ञ के लिए भूमि जोतते समय हल की नोक से धरती में से एक कन्या प्रकट हुई। हल से बनी रेखा को ‘सीता’ कहते हैं, इसलिए उनका नाम सीता पड़ा। धरती से जन्म लेने के कारण वे भूमिजा कहलाईं, और जनक की पुत्री होने से जानकी और मिथिला की होने से मैथिली।',
        'माँ सीता धैर्य, पवित्रता और अटूट निष्ठा की प्रतीक मानी जाती हैं। इसीलिए सुहागिन स्त्रियाँ इस दिन उनका व्रत रखकर सुखी और प्रेम भरे दांपत्य की कामना करती हैं।',
      ],
      customs: [
        'सुहागिन स्त्रियाँ व्रत रखती हैं और मध्याह्न में सीता-राम की साथ में पूजा करती हैं।',
        'माँ सीता को चुनरी, सिंदूर, चूड़ियाँ और सुहाग की सामग्री चढ़ाई जाती है।',
        'घर में रामचरितमानस के सीता-प्रसंग, जैसे पुष्प वाटिका और विवाह, का पाठ किया जाता है।',
        'पूजा के बाद अन्न, वस्त्र और सुहाग की वस्तुएँ दान की जाती हैं।',
        'बिहार के सीतामढ़ी, नेपाल के जनकपुर और अयोध्या के मंदिरों में इस दिन बड़ा उत्सव होता है।',
      ],
    },
    en: {
      story: [
        'Vaishakha Shukla Navami is kept as the day Maa Sita appeared, also called Janaki Jayanti; some traditions, especially in Mithila, also keep Janaki Jayanti on Phalguna Krishna Ashtami. Just as the Navami of Chaitra belongs to Shri Ram, the Navami of Vaishakha is held to belong to Maa Sita.',
        'In the Valmiki Ramayana, King Janaka himself tells how, as he ploughed the ground for a yajna, a baby girl rose from the earth at the tip of the plough. The furrow a plough makes is called ‘sita’, and so she was named. Born of the earth she is Bhumija; as Janaka’s daughter, Janaki; and as the princess of Mithila, Maithili.',
        'Maa Sita is revered for her patience, purity and unwavering devotion. So married women fast for her on this day and pray for a happy and loving marriage.',
      ],
      customs: [
        'Married women keep a fast and worship Sita and Ram together at midday.',
        'Maa Sita is offered a chunri, sindoor, bangles and the other signs of a married woman.',
        'At home, the Sita episodes of the Ramcharitmanas, such as the flower garden and the wedding, are read aloud.',
        'After the puja, grain, clothes and suhag items are given in daan.',
        'Sitamarhi in Bihar, Janakpur in Nepal and the temples of Ayodhya hold great celebrations.',
      ],
    },
  },
  narasimha_jayanti: {
    hi: {
      story: [
        'वैशाख शुक्ल चतुर्दशी को भगवान विष्णु के नृसिंह अवतार का प्राकट्य मनाया जाता है। भागवत पुराण के अनुसार असुरराज हिरण्यकशिपु ने ब्रह्मा जी से वरदान पाया था कि उसे न कोई मनुष्य मार सके न पशु, न घर के भीतर न बाहर, न दिन में न रात में, न धरती पर न आकाश में, और न किसी अस्त्र-शस्त्र से।',
        'इस वरदान के घमंड में उसने अपने ही पुत्र, हरि-भक्त प्रह्लाद को मारना चाहा। एक दिन उसने खंभे की ओर इशारा करके पूछा कि क्या तेरा भगवान इसमें भी है। तभी खंभा फाड़कर भगवान आधे मनुष्य, आधे सिंह के रूप में प्रकट हुए। संध्या के समय, देहरी पर, अपनी गोद में रखकर उन्होंने नखों से उसका अंत किया, और वरदान की हर शर्त बनी रही।',
        'भगवान का क्रोध किसी से शांत नहीं हुआ, तब बालक प्रह्लाद की स्तुति से वे शांत हुए। इसीलिए नृसिंह भगवान को भक्तों के रक्षक और हर भय को दूर करने वाले के रूप में पूजा जाता है।',
      ],
      customs: [
        'भक्त सूर्योदय से व्रत का संकल्प लेते हैं और दिन भर फलाहार पर रहते हैं।',
        'संध्या के समय, जिस घड़ी भगवान प्रकट हुए थे, नृसिंह भगवान और माँ लक्ष्मी की पूजा होती है।',
        'घर में भागवत से प्रह्लाद की कथा पढ़ी जाती है और नृसिंह भगवान की आरती गाई जाती है।',
        'दक्षिण भारत में भगवान को गुड़ और इलायची का ठंडा पानकम चढ़ाया जाता है।',
        'आंध्र के अहोबिलम और सिंहाचलम जैसे नृसिंह मंदिरों में इस दिन बड़ा उत्सव होता है।',
      ],
    },
    en: {
      story: [
        'Vaishakha Shukla Chaturdashi celebrates the appearance of Narasimha, the avatar of Vishnu. In the Bhagavata Purana, the demon king Hiranyakashipu won a boon from Brahma that he could be killed by neither man nor beast, neither inside nor outside, neither by day nor by night, neither on earth nor in the sky, and by no weapon.',
        'Proud of this boon, he tried to kill his own son Prahlad, a devotee of Hari. One day he pointed at a pillar and asked whether Prahlad’s God was in that too. The pillar split, and the Lord came out, half man and half lion. At dusk, on the threshold, holding the king on his lap, he ended him with his claws, and every term of the boon held.',
        'No one could calm the Lord’s fury until the child Prahlad sang his praise. So Narasimha is worshipped as the protector of devotees and the one who drives away every fear.',
      ],
      customs: [
        'Devotees take the vow at sunrise and keep a fruit-only fast through the day.',
        'At dusk, the hour the Lord appeared, Narasimha is worshipped together with Maa Lakshmi.',
        'At home, Prahlad’s story is read from the Bhagavata and the Narasimha aarti is sung.',
        'In South India the Lord is offered panakam, a cool drink of jaggery and cardamom.',
        'Narasimha temples such as Ahobilam and Simhachalam in Andhra Pradesh hold great festivities.',
      ],
    },
  },
  buddha_purnima: {
    hi: {
      story: [
        'वैशाख पूर्णिमा को बुद्ध पूर्णिमा कहते हैं। बौद्ध परंपरा के अनुसार इसी पूर्णिमा को लुम्बिनी में राजा शुद्धोदन और रानी मायादेवी के पुत्र सिद्धार्थ का जन्म हुआ। राजमहल के सुखों के बीच पले सिद्धार्थ ने बुढ़ापे, रोग और मृत्यु को देखकर दुःख का कारण जानने के लिए घर-परिवार छोड़ दिया।',
        'बरसों की कठिन तपस्या के बाद उन्होंने अति से बचकर बीच का मार्ग अपनाया। सुजाता की दी हुई खीर ग्रहण कर वे बोधगया में पीपल के पेड़ के नीचे ध्यान में बैठे, और परंपरा के अनुसार वैशाख पूर्णिमा की रात उन्हें बोध प्राप्त हुआ। तब से वे बुद्ध, यानी जागे हुए, कहलाए, और वह पेड़ बोधि वृक्ष।',
        'अस्सी वर्ष की आयु में कुशीनगर में उनका महापरिनिर्वाण हुआ, और यह भी वैशाख पूर्णिमा को ही माना जाता है। इसलिए यह दिन बौद्धों के लिए सबसे पावन है और बहुत से हिंदू परिवार भी इसे श्रद्धा से मनाते हैं; कुछ पुराणों की अवतार-सूचियों में बुद्ध को विष्णु का अवतार भी गिना गया है।',
      ],
      customs: [
        'बौद्ध विहारों में लोग सफ़ेद वस्त्र पहनकर जाते हैं, बुद्ध प्रतिमा पर फूल चढ़ाते हैं और दीप जलाते हैं।',
        'बोधगया, सारनाथ, कुशीनगर और लुम्बिनी में दूर-दूर से श्रद्धालु दर्शन और ध्यान के लिए पहुँचते हैं।',
        'बोधि वृक्ष या घर के पास के पीपल को दूध मिला जल चढ़ाया जाता है।',
        'सुजाता की याद में कई जगह खीर बनाकर बाँटी जाती है, और लोग इस दिन मांसाहार से दूर रहते हैं।',
        'हिंदू घरों में वैशाख पूर्णिमा पर पवित्र स्नान, दान और सत्यनारायण कथा की परंपरा है।',
      ],
    },
    en: {
      story: [
        'The full moon of Vaishakha is Buddha Purnima. In Buddhist tradition, on this full moon Siddhartha was born at Lumbini to King Shuddhodana and Queen Maya Devi. Raised among the comforts of a palace, he saw old age, sickness and death, and left his home and family to find the cause of suffering.',
        'After years of harsh austerity he turned away from extremes to a middle way. Having accepted a bowl of kheer from Sujata, he sat in meditation beneath a peepal tree at Bodh Gaya, and by tradition he attained enlightenment on the night of Vaishakha Purnima. From then he was the Buddha, the awakened one, and the tree the Bodhi tree.',
        'At the age of eighty he passed into mahaparinirvana at Kushinagar, also held to be on Vaishakha Purnima. So the day is the holiest of the year for Buddhists, and many Hindu families honour it too; some Puranic lists of avatars count the Buddha among the avatars of Vishnu.',
      ],
      customs: [
        'People visit Buddhist viharas dressed in white, offer flowers before the Buddha and light lamps.',
        'Pilgrims travel to Bodh Gaya, Sarnath, Kushinagar and Lumbini for darshan and meditation.',
        'Water mixed with milk is poured at the Bodhi tree, or at a peepal tree near home.',
        'In Sujata’s memory kheer is cooked and shared in many places, and people avoid meat on this day.',
        'In Hindu homes Vaishakha Purnima is kept with a holy dip, daan and the Satyanarayan Katha.',
      ],
    },
  },
};
