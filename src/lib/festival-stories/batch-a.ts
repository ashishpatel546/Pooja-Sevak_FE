import type { FestivalStoryText } from './types';
import type { FestivalId } from '@/lib/types';

export const STORIES_A: Partial<Record<FestivalId, FestivalStoryText>> = {
  makar_sankranti: {
    hi: {
      story: [
        'मकर संक्रांति वह दिन है जब सूर्यदेव धनु राशि से निकलकर मकर राशि में प्रवेश करते हैं और उनकी उत्तरायण यात्रा शुरू होती है। शास्त्रों में उत्तरायण को देवताओं का दिन कहा गया है, इसलिए इस समय किया गया स्नान, दान और जप विशेष पुण्य देने वाला माना जाता है।',
        'महाभारत में भीष्म पितामह शरशय्या पर लेटे हुए उत्तरायण की प्रतीक्षा करते रहे और सूर्य के उत्तरायण होने पर ही उन्होंने देह त्यागी। लोक परंपरा यह भी कहती है कि इस दिन सूर्यदेव अपने पुत्र शनिदेव से मिलने उनके घर जाते हैं, क्योंकि मकर राशि के स्वामी शनि हैं।',
        'एक और कथा के अनुसार, राजा भगीरथ के पीछे-पीछे चलती हुई माँ गंगा इसी दिन कपिल मुनि के आश्रम से होकर सागर में मिलीं और भगीरथ के पूर्वजों का उद्धार हुआ। इसी स्मृति में आज भी गंगासागर में बड़ा स्नान-पर्व लगता है।',
      ],
      customs: [
        'भोर में गंगा या किसी पवित्र नदी में स्नान करें; न हो सके तो घर पर जल में तिल डालकर नहाएँ।',
        'सूर्यदेव को जल का अर्घ्य दें और तिल, गुड़, खिचड़ी, कंबल व अन्न का दान करें।',
        'पूर्वी उत्तर प्रदेश और बिहार में यह पर्व “खिचड़ी” कहलाता है; गोरखपुर में गोरखनाथ जी को खिचड़ी चढ़ाई जाती है।',
        'घर-घर तिल के लड्डू, गजक और रेवड़ी बनती-बँटती है; महाराष्ट्र में तिल-गुड़ देकर मीठा बोलने को कहते हैं।',
        'गुजरात और राजस्थान में दिन भर पतंगें उड़ती हैं, और प्रयागराज में माघ मेले का पहला बड़ा स्नान होता है।',
        'यही पर्व तमिलनाडु में पोंगल, असम में माघ बिहू और पंजाब में एक दिन पहले लोहड़ी के रूप में मनाया जाता है।',
      ],
    },
    en: {
      story: [
        'Makar Sankranti marks the day the Sun leaves Dhanu and enters Makara (Capricorn), beginning its northward journey, Uttarayan. The scriptures call Uttarayan the daytime of the gods, so bathing, giving and prayer at this time are held to bring special merit.',
        'In the Mahabharata, Bhishma lay on his bed of arrows waiting for Uttarayan, and gave up his body only once the Sun had turned north. Folk tradition also says that on this day Surya visits his son Shani, since Shani is the lord of Makara.',
        'In another telling, Ganga, following King Bhagiratha, flowed past the hermitage of Sage Kapila on this day and met the sea, freeing Bhagiratha’s ancestors. That memory is why a great bathing festival still gathers at Gangasagar.',
      ],
      customs: [
        'Bathe at dawn in the Ganga or another holy river; at home, add sesame seeds to the bathwater.',
        'Offer water to the Sun and give sesame, jaggery, khichdi, blankets and grain in daan.',
        'In eastern Uttar Pradesh and Bihar the day is simply called “Khichdi”; in Gorakhpur khichdi is offered to Gorakhnath.',
        'Homes make and share til laddoos, gajak and revdi; in Maharashtra people give til-gul and ask each other to speak sweetly.',
        'Gujarat and Rajasthan fill the sky with kites, and Prayagraj holds the first great bath of the Magh Mela.',
        'The same season is Pongal in Tamil Nadu, Magh Bihu in Assam, and Lohri the night before in Punjab.',
      ],
    },
  },
  vasant_panchami: {
    hi: {
      story: [
        'माघ शुक्ल पंचमी को वसंत पंचमी मनाई जाती है, जिसे वसंत ऋतु के आगमन का पहला उत्सव माना जाता है। खेतों में सरसों पीली हो उठती है, आम पर बौर आने लगते हैं और इसी उल्लास के बीच विद्या, वाणी और कला की देवी माँ सरस्वती की पूजा होती है।',
        'लोक में प्रचलित कथा है कि ब्रह्मा जी ने सृष्टि रची, पर चारों ओर मौन था। तब वीणा धारण किए माँ सरस्वती प्रकट हुईं और उनके स्वर से जगत को वाणी और संगीत मिला। इसी कारण यह दिन उनके प्राकट्य से जोड़ा जाता है और नई विद्या शुरू करने के लिए शुभ माना जाता है।',
        'वसंत को कामदेव का सखा भी कहा गया है, इसलिए कई जगह इस दिन कामदेव और रति का भी स्मरण किया जाता है।',
      ],
      customs: [
        'घर के लोग पीले वस्त्र पहनते हैं और माँ सरस्वती को पीले फूल, विशेषकर गेंदा और सरसों के फूल चढ़ाते हैं।',
        'पुस्तकें, कलम और वाद्य माँ के सामने रखकर पूजा की जाती है; उस दिन उनसे पढ़ाई या रियाज़ नहीं करते।',
        'छोटे बच्चों का अक्षरारंभ कराया जाता है, उनसे पहली बार कुछ लिखवाकर विद्या की शुरुआत होती है।',
        'भोग में केसरिया भात, पीली बूँदी या बेसन के लड्डू जैसी पीली मिठाइयाँ बनती हैं।',
        'बंगाल में स्कूल-कॉलेजों और घरों में सरस्वती पूजा धूमधाम से होती है, और पंजाब में पतंगबाज़ी की जाती है।',
      ],
    },
    en: {
      story: [
        'Vasant Panchami falls on the fifth day of the bright half of Magha and is treated as the first festival of spring. Mustard fields turn yellow, mango trees begin to blossom, and in that brightness families worship Maa Saraswati, Goddess of learning, speech and the arts.',
        'A widely told story says that when Brahma had made the world, all was silent. Then Saraswati appeared holding her veena, and her music gave the world speech and sound. So the day is linked with her appearance and is held auspicious for beginning any new learning.',
        'Spring is also called the companion of Kamadeva, so in many places Kamadeva and Rati are remembered on this day too.',
      ],
      customs: [
        'The family dresses in yellow and offers yellow flowers, especially marigold and mustard blossoms, to Maa Saraswati.',
        'Books, pens and instruments are placed before the Goddess and worshipped; they are not used for study that day.',
        'Small children are given akshar-arambh, writing their first letters as the start of their learning.',
        'Yellow dishes such as saffron rice, yellow boondi or besan laddoos are made as bhog.',
        'Bengal keeps a grand Saraswati Puja in schools and homes, and Punjab marks the day with kite flying.',
      ],
    },
  },
  maha_shivratri: {
    hi: {
      story: [
        'महाशिवरात्रि भगवान शिव की सबसे बड़ी रात मानी जाती है। शिव पुराण में कथा है कि एक बार ब्रह्मा जी और विष्णु जी में यह विवाद हुआ कि दोनों में बड़ा कौन है। तभी उनके बीच अग्नि का एक अनंत स्तंभ प्रकट हुआ, जिसका आदि और अंत दोनों में से कोई न खोज सका। वही ज्योतिर्लिंग रूप में शिव थे।',
        'बहुत-सी परंपराओं में यह रात शिव और पार्वती के विवाह की रात के रूप में मनाई जाती है। इसीलिए कई शहरों में इस दिन शिव की बारात निकलती है और भक्त इसे दांपत्य के मंगल से भी जोड़ते हैं।',
        'शिव पुराण में एक शिकारी की कथा भी है, जो रात भर बेल के पेड़ पर जागता रहा और अनजाने में नीचे के शिवलिंग पर बेलपत्र और जल गिराता रहा। उस अनजानी पूजा से भी उसे शिव की कृपा मिली। यही बताता है कि इस रात का जागरण और सच्चा भाव कितना मूल्यवान है।',
      ],
      customs: [
        'दिन भर व्रत रखा जाता है; कई लोग केवल फल और दूध लेते हैं, कुछ निर्जल रहते हैं।',
        'शिवलिंग पर जल, दूध, दही, शहद और गंगाजल से अभिषेक करके बेलपत्र, धतूरा और आक के फूल चढ़ाते हैं।',
        'रात के चारों प्रहर अलग-अलग पूजा होती है और भक्त भजन-कीर्तन करते हुए जागरण करते हैं।',
        'काशी विश्वनाथ समेत ज्योतिर्लिंगों और शिव मंदिरों में रात भर दर्शन के लिए लंबी कतारें लगती हैं।',
        'वाराणसी सहित कई शहरों में शिव-बारात निकलती है, जिसमें भूत-गण के वेश में लोग नाचते-गाते चलते हैं।',
        'अगली सुबह स्नान-पूजा के बाद व्रत का पारण किया जाता है।',
      ],
    },
    en: {
      story: [
        'Maha Shivratri is held to be Lord Shiva’s greatest night. The Shiva Purana tells how Brahma and Vishnu once argued over which of them was greater. A boundless pillar of fire rose between them, and neither could find its beginning or its end. That pillar was Shiva himself, as the jyotirlinga.',
        'Many traditions also keep this night as the wedding of Shiva and Parvati. That is why Shiv baraat processions go out in many towns, and devotees pray for a happy married life.',
        'The Shiva Purana also tells of a hunter who stayed awake all night in a bel tree, unknowingly dropping leaves and water onto a Shivling below. Even that unknowing worship won him Shiva’s grace, which is why the night’s vigil and a sincere heart are held so precious.',
      ],
      customs: [
        'A fast is kept through the day; many take only fruit and milk, and some go without water.',
        'The Shivling is bathed with water, milk, curd, honey and Ganga jal, then offered bel patra, dhatura and aak flowers.',
        'Worship is offered separately in each of the night’s four prahars, and devotees stay awake singing bhajans.',
        'Long queues form all night at the jyotirlingas, including Kashi Vishwanath, and at Shiva temples everywhere.',
        'Varanasi and other towns hold a Shiv baraat, with people dancing along dressed as Shiva’s ganas.',
        'The fast is broken the next morning after a bath and puja.',
      ],
    },
  },
  holika_dahan: {
    hi: {
      story: [
        'होलिका दहन की कथा भक्त प्रह्लाद से जुड़ी है। भागवत पुराण के अनुसार असुरराज हिरण्यकशिपु स्वयं को ही ईश्वर मानता था, पर उसका पुत्र प्रह्लाद भगवान विष्णु का अटल भक्त था। पिता ने उसे डराया, यातनाएँ दीं, पर प्रह्लाद ने हरि का नाम नहीं छोड़ा।',
        'लोक परंपरा में आगे की कथा यह है कि हिरण्यकशिपु की बहन होलिका को अग्नि में न जलने का वरदान था। वह प्रह्लाद को गोद में लेकर जलती चिता में बैठ गई। पर भगवान की कृपा से प्रह्लाद सुरक्षित रहे और होलिका जल गई। तभी से फाल्गुन पूर्णिमा की रात होलिका जलाकर बुराई पर अच्छाई की जीत का स्मरण किया जाता है।',
        'बाद में भगवान ने नृसिंह रूप में प्रकट होकर हिरण्यकशिपु का अंत किया। दक्षिण भारत में इसी रात को कामदहन के रूप में भी मनाते हैं, जब भगवान शिव ने कामदेव को भस्म किया था।',
      ],
      customs: [
        'कई दिन पहले से चौराहे पर लकड़ियाँ और उपले इकट्ठे किए जाते हैं; घरों में गोबर की बड़कुल्ले की मालाएँ बनती हैं।',
        'जलाने से पहले महिलाएँ होलिका की पूजा करती हैं, उसके चारों ओर कच्चा सूत लपेटती हैं और जल चढ़ाती हैं।',
        'रोली, अक्षत, फूल, गुड़ और नारियल अर्पित करके परिवार अग्नि की परिक्रमा करता है।',
        'नई फसल की गेहूँ-जौ की बालियाँ आग में भूनी जाती हैं और प्रसाद के रूप में घर लाई जाती हैं।',
        'कई घरों में होलिका की थोड़ी राख घर लाकर माथे पर लगाई जाती है, इसे शुभ और रक्षक माना जाता है।',
      ],
    },
    en: {
      story: [
        'The story of Holika Dahan belongs to the devotee Prahlad. In the Bhagavata Purana, the demon king Hiranyakashipu demanded to be worshipped as God, but his son Prahlad was an unshakeable devotee of Lord Vishnu. His father threatened and tormented him, yet Prahlad never gave up the name of Hari.',
        'Folk tradition carries the story on: Hiranyakashipu’s sister Holika had a boon that fire could not burn her. She sat in a blazing pyre with Prahlad in her lap. By the Lord’s grace Prahlad came out unharmed and Holika burned. So on the night of Phalguna Purnima, a fire is lit to remember the victory of good over evil.',
        'Later the Lord appeared as Narasimha and ended Hiranyakashipu. In South India the same night is also kept as Kama Dahan, when Lord Shiva burned Kamadeva to ashes.',
      ],
      customs: [
        'For days beforehand wood and cow-dung cakes are gathered at the crossroads; at home, garlands of dung cakes (badkulle) are made.',
        'Before the fire is lit, women worship Holika, wind raw cotton thread around the pyre and offer water.',
        'The family offers roli, rice, flowers, jaggery and coconut, then walks around the fire.',
        'Ears of new wheat and barley are roasted in the flames and brought home as prasad.',
        'Many families carry a little of the ash home and touch it to the forehead as a blessing and protection.',
      ],
    },
  },
  holi: {
    hi: {
      story: [
        'होलिका दहन की अगली सुबह रंगों वाली होली खेली जाती है, जिसे धुलेंडी भी कहते हैं। प्रह्लाद की रक्षा की खुशी और वसंत के आगमन का उल्लास, दोनों मिलकर इसे साल का सबसे खुला और आनंद भरा पर्व बनाते हैं, जिसमें छोटे-बड़े, अपने-पराए सब एक रंग में रंग जाते हैं।',
        'ब्रज की लोक परंपरा में होली राधा-कृष्ण की लीला से जुड़ी है। कहते हैं, साँवले कन्हैया ने माँ यशोदा से पूछा कि राधा इतनी गोरी क्यों हैं; माँ ने हँसकर कहा कि जाकर उन पर रंग लगा दो। तभी से ब्रज में रंग खेलने की रीत चली, और आज भी मथुरा-वृंदावन की होली सबसे निराली मानी जाती है।',
      ],
      customs: [
        'सुबह से गुलाल, अबीर और रंगों से होली खेली जाती है; पहले बड़ों के पैरों पर गुलाल लगाकर आशीर्वाद लेते हैं।',
        'घरों में गुझिया, दही-बड़े, पापड़ और ठंडाई बनती है, और आने वाले हर व्यक्ति को परोसी जाती है।',
        'दोपहर बाद नहा-धोकर नए कपड़े पहनकर लोग एक-दूसरे के घर होली मिलने जाते हैं और गले मिलते हैं।',
        'बरसाना और नंदगाँव में लट्ठमार होली होती है, और वृंदावन के मंदिरों में फूलों की होली खेली जाती है।',
        'पूर्वी उत्तर प्रदेश और बिहार में ढोलक-झाँझ के साथ फगुआ गाया जाता है।',
        'बंगाल और ओडिशा में इसी दिन दोल यात्रा होती है, जिसमें राधा-कृष्ण को झूले पर बिठाकर रंग चढ़ाते हैं।',
      ],
    },
    en: {
      story: [
        'The morning after Holika Dahan is Holi of colours, also called Dhulandi. The joy of Prahlad’s rescue and the gladness of spring come together to make it the year’s most open-hearted festival, when young and old, family and strangers, are all coloured alike.',
        'In the folk tradition of Braj, Holi belongs to Radha and Krishna. Dark-skinned Krishna is said to have asked Mother Yashoda why Radha was so fair; she laughed and told him to go and colour her face. So began the playing of colours in Braj, and Holi in Mathura and Vrindavan is still the most celebrated of all.',
      ],
      customs: [
        'From morning people play with gulal, abir and colours, first touching gulal to elders’ feet for their blessing.',
        'Homes make gujiya, dahi bade, papad and thandai, served to everyone who comes to the door.',
        'In the afternoon, after bathing and changing into new clothes, people visit each other for Holi milan and embrace.',
        'Barsana and Nandgaon keep the Lathmar Holi, and Vrindavan’s temples play Holi with flowers.',
        'In eastern Uttar Pradesh and Bihar, groups sing phagua to the dholak and cymbals.',
        'In Bengal and Odisha the day is Dol Yatra, when Radha-Krishna are placed on a swing and offered colour.',
      ],
    },
  },
  chaitra_navratri: {
    hi: {
      story: [
        'चैत्र शुक्ल प्रतिपदा से नवमी तक के नौ दिन चैत्र नवरात्रि कहलाते हैं; वसंत में आने के कारण इन्हें वासंतिक नवरात्रि भी कहा जाता है। हिंदू नववर्ष इन्हीं दिनों से शुरू होता है, इसलिए नए साल का आरंभ माँ दुर्गा की आराधना से होता है।',
        'मार्कंडेय पुराण में आने वाली दुर्गा सप्तशती बताती है कि जब महिषासुर जैसे असुरों ने देवताओं को पराजित कर दिया, तब सब देवताओं के तेज से माँ दुर्गा प्रकट हुईं। उन्होंने मधु-कैटभ, महिषासुर और शुंभ-निशुंभ का अंत करके संसार को भय से मुक्त किया।',
        'नवरात्रि के हर दिन माँ के एक स्वरूप की पूजा होती है: शैलपुत्री, ब्रह्मचारिणी, चंद्रघंटा, कूष्मांडा, स्कंदमाता, कात्यायनी, कालरात्रि, महागौरी और सिद्धिदात्री। नौवें दिन राम नवमी पड़ती है, जिससे यह नवरात्रि और भी पावन हो जाती है।',
      ],
      customs: [
        'पहले दिन कलश स्थापना होती है और मिट्टी में जौ बोए जाते हैं, जो नौ दिनों में हरे जवारे बन जाते हैं।',
        'बहुत-से घरों में नौ दिन तक अखंड ज्योति जलती है और रोज़ सुबह-शाम माँ की आरती होती है।',
        'व्रत रखने वाले अन्न छोड़कर कुट्टू, सिंघाड़ा, साबूदाना, फल और दूध का फलाहार करते हैं।',
        'घर पर या मंदिर में दुर्गा सप्तशती का पाठ किया जाता है।',
        'अष्टमी या नवमी को कन्या पूजन होता है: नौ कन्याओं के पैर धोकर हलवा-पूरी-चना खिलाते हैं।',
        'विंध्याचल, वैष्णो देवी और देवी के अन्य धामों में इन दिनों भारी भीड़ उमड़ती है।',
      ],
    },
    en: {
      story: [
        'The nine days from the first to the ninth of Chaitra’s bright half are Chaitra Navratri, also called Vasantik Navratri because they fall in spring. The Hindu new year begins with them, so the year opens with the worship of Maa Durga.',
        'The Durga Saptashati, part of the Markandeya Purana, tells how demons such as Mahishasura defeated the gods, and how Maa Durga arose from the combined radiance of all the gods. She destroyed Madhu-Kaitabha, Mahishasura and Shumbha-Nishumbha, freeing the world from fear.',
        'Each day one form of the Goddess is worshipped: Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri and Siddhidatri. The ninth day is Ram Navami, which makes this Navratri all the more sacred.',
      ],
      customs: [
        'On the first day a kalash is installed and barley is sown in soil, growing into green jaware over nine days.',
        'Many homes keep an akhand jyoti burning for all nine days, with aarti every morning and evening.',
        'Those fasting give up grain and eat kuttu, singhara, sabudana, fruit and milk.',
        'The Durga Saptashati is read at home or in the temple.',
        'On Ashtami or Navami comes kanya pujan: nine young girls have their feet washed and are fed halwa, puri and chana.',
        'Vindhyachal, Vaishno Devi and other shrines of the Goddess draw huge crowds in these days.',
      ],
    },
  },
  gudi_padwa: {
    hi: {
      story: [
        'चैत्र शुक्ल प्रतिपदा हिंदू नववर्ष का पहला दिन है, और इसी दिन से नया विक्रम संवत् शुरू होता है। पुराणों की परंपरा के अनुसार ब्रह्मा जी ने इसी तिथि को सृष्टि की रचना आरंभ की थी, इसलिए इसे हर नई शुरुआत के लिए शुभ माना जाता है। इसी दिन चैत्र नवरात्रि भी शुरू होती है।',
        'महाराष्ट्र में यह गुड़ी पड़वा कहलाता है। घर के बाहर ऊँची गुड़ी विजय और मंगल का प्रतीक है; बहुत-से लोग इसे श्रीराम के अयोध्या लौटने के उत्सव से जोड़ते हैं, तो कुछ परंपराएँ इसे शालिवाहन शक संवत् के आरंभ से।',
        'कर्नाटक, आंध्र प्रदेश और तेलंगाना में यही दिन उगादि है, जिसका अर्थ है नए युग का आरंभ। यहाँ नए पंचांग का पाठ सुनकर पूरे वर्ष का फल जाना जाता है।',
      ],
      customs: [
        'उत्तर भारत में घर-घर कलश स्थापना के साथ नवरात्रि शुरू होती है और नए संवत् की पूजा की जाती है।',
        'सुबह नीम की कोंपलें मिश्री या गुड़ के साथ खाई जाती हैं, ताकि साल भर सेहत बनी रहे।',
        'महाराष्ट्र में बाँस पर रेशमी कपड़ा, नीम-आम के पत्ते, शक्कर की माला और उल्टा लोटा सजाकर गुड़ी खड़ी करते हैं।',
        'दरवाज़े पर रंगोली और आम के पत्तों का तोरण लगता है; महाराष्ट्र में पूरनपोली और श्रीखंड बनते हैं।',
        'उगादि पर छह स्वादों वाली उगादि पचड़ी बनती है, जिसमें नीम के फूल, गुड़, इमली और कच्चा आम होते हैं।',
        'मंदिरों और घरों में नए वर्ष का पंचांग पढ़कर सुनाया जाता है।',
      ],
    },
    en: {
      story: [
        'The first day of Chaitra’s bright half is the Hindu new year, when the new Vikram Samvat begins. Puranic tradition holds that Brahma began the work of creation on this tithi, so it is considered auspicious for every new beginning. Chaitra Navratri also starts on this day.',
        'In Maharashtra the day is Gudi Padwa. The tall gudi raised outside the home stands for victory and good fortune; many link it to the celebration of Lord Ram’s return to Ayodhya, while some traditions link it to the start of the Shalivahana Shaka era.',
        'In Karnataka, Andhra Pradesh and Telangana the same day is Ugadi, meaning the start of a new age. There, families listen to a reading of the new panchang to hear what the year holds.',
      ],
      customs: [
        'In North India, Navratri begins at home with the kalash installation, and the new samvat is worshipped.',
        'In the morning, tender neem leaves are eaten with mishri or jaggery for good health through the year.',
        'In Maharashtra a gudi is raised: a bamboo pole with silk cloth, neem and mango leaves, a sugar garland and an upturned pot.',
        'Rangoli and a toran of mango leaves adorn the door; Maharashtrian homes make puran poli and shrikhand.',
        'For Ugadi, families make Ugadi pachadi of six tastes, with neem flowers, jaggery, tamarind and raw mango.',
        'The new year’s panchang is read aloud in temples and homes.',
      ],
    },
  },
  ram_navami: {
    hi: {
      story: [
        'चैत्र शुक्ल नवमी को भगवान श्रीराम का जन्म हुआ था। वाल्मीकि रामायण और तुलसीदास जी के रामचरितमानस दोनों में कथा है कि संतान की कामना से राजा दशरथ ने पुत्रकामेष्टि यज्ञ कराया। यज्ञ से मिली खीर रानियों ने ग्रहण की, और समय आने पर माता कौशल्या की गोद में श्रीराम प्रकट हुए।',
        'रामचरितमानस के बालकांड में तुलसीदास जी बताते हैं कि वह मध्याह्न का समय था, न बहुत गर्मी थी न ठंड, और पूरी अयोध्या आनंद में डूब गई। उसी दिन भरत, लक्ष्मण और शत्रुघ्न का भी जन्म हुआ। तुलसीदास जी ने स्वयं लिखा है कि उन्होंने रामचरितमानस की रचना भी रामनवमी के दिन ही आरंभ की थी।',
      ],
      customs: [
        'बहुत-से लोग व्रत रखते हैं और दोपहर में राम जन्म के बाद ही प्रसाद लेते हैं।',
        'मध्याह्न में राम लला को पालने में झुलाया जाता है, शंख-घंटे बजते हैं और बधाई गीत गाए जाते हैं।',
        'प्रसाद में पंजीरी, पंचामृत और फल चढ़ाए जाते हैं।',
        'घरों और मंदिरों में रामचरितमानस का पाठ होता है; कई जगह नवरात्रि भर का अखंड पाठ इसी दिन पूरा होता है।',
        'अयोध्या में सरयू स्नान और राम जन्मोत्सव का बड़ा मेला लगता है, और शहरों में शोभा यात्रा निकलती है।',
        'दक्षिण भारत में इस दिन सीता-राम कल्याणम् होता है, और पानकम् व नीर मोर बाँटे जाते हैं।',
      ],
    },
    en: {
      story: [
        'Lord Ram was born on the ninth day of Chaitra’s bright half. Both the Valmiki Ramayana and Tulsidas’s Ramcharitmanas tell how King Dasharatha, longing for children, held the putrakameshti yagya. The queens shared the sacred kheer it yielded, and in time Ram was born to Mother Kaushalya.',
        'In the Bal Kand of the Ramcharitmanas, Tulsidas describes the hour as midday, neither too hot nor too cold, with all Ayodhya overflowing with joy. Bharat, Lakshman and Shatrughna were born the same day. Tulsidas himself writes that he began composing the Ramcharitmanas on Ram Navami.',
      ],
      customs: [
        'Many keep a fast and take prasad only after Ram’s birth is celebrated at midday.',
        'At midday baby Ram is rocked in a cradle, conches and bells sound, and songs of celebration are sung.',
        'Panjiri, panchamrit and fruit are offered as prasad.',
        'The Ramcharitmanas is read in homes and temples; in many places a Navratri-long reading concludes on this day.',
        'Ayodhya fills with pilgrims bathing in the Saryu, and towns hold shobha yatra processions.',
        'In South India the day is marked with Sita Rama Kalyanam, and panakam and neer mor are shared.',
      ],
    },
  },
  hanuman_jayanti: {
    hi: {
      story: [
        'हनुमान जी माता अंजना और वानरराज केसरी के पुत्र हैं, और पवनदेव के अंश से जन्मे होने के कारण पवनपुत्र कहलाते हैं। वाल्मीकि रामायण के किष्किंधाकांड में जाम्बवान उन्हें उनके जन्म की यह कथा सुनाकर उनके भूले हुए बल की याद दिलाते हैं।',
        'कथा है कि बचपन में उगते सूर्य को पका फल समझकर हनुमान जी उसे पकड़ने आकाश में उछल पड़े। तब इंद्र के वज्र से उनकी हनु, यानी ठुड्डी, पर चोट लगी, और इसी से उनका नाम हनुमान पड़ा। पुत्र को आहत देखकर पवनदेव रूठ गए, तो देवताओं ने हनुमान जी को अनेक वरदान देकर उन्हें मनाया।',
        'उत्तर भारत में हनुमान जयंती चैत्र पूर्णिमा को मनाई जाती है। कई क्षेत्रों में यह कार्तिक कृष्ण चतुर्दशी को, और दक्षिण के कुछ भागों में अलग मास में मनाई जाती है।',
      ],
      customs: [
        'सुबह स्नान के बाद हनुमान जी को चमेली के तेल में मिला सिंदूर का चोला चढ़ाया जाता है।',
        'भोग में बूँदी या बेसन के लड्डू, गुड़-चना और केले चढ़ाए जाते हैं।',
        'घरों और मंदिरों में हनुमान चालीसा, बजरंग बाण और सुंदरकांड का पाठ होता है।',
        'कई भक्त दिन भर व्रत रखते हैं और मंदिर में लाल ध्वजा अर्पित करते हैं।',
        'वाराणसी के संकटमोचन, अयोध्या की हनुमानगढ़ी और लखनऊ के अलीगंज मंदिर में भारी भीड़ उमड़ती है।',
        'कई शहरों में बजरंगबली की झाँकियों के साथ शोभा यात्रा निकलती है।',
      ],
    },
    en: {
      story: [
        'Hanuman is the son of Mother Anjana and the vanara king Kesari, and is called Pavanputra because he was born of the Wind God’s blessing. In the Kishkindha Kand of the Valmiki Ramayana, Jambavan tells him this story of his birth to remind him of the strength he had forgotten.',
        'As a child, Hanuman mistook the rising Sun for a ripe fruit and leapt into the sky to catch it. Indra’s thunderbolt struck his jaw (hanu), and so he came to be called Hanuman. Seeing his son hurt, the Wind God withdrew in grief, and the gods won him back by granting Hanuman many boons.',
        'In North India Hanuman Jayanti is kept on Chaitra Purnima. Many regions celebrate it on Kartik Krishna Chaturdashi instead, and parts of the South in a different month.',
      ],
      customs: [
        'After the morning bath, Hanuman is offered a chola of sindoor mixed with jasmine oil.',
        'Boondi or besan laddoos, jaggery with roasted gram, and bananas are offered as bhog.',
        'The Hanuman Chalisa, Bajrang Baan and Sundarkand are recited at home and in temples.',
        'Many devotees fast through the day and offer a red flag at the temple.',
        'Sankat Mochan in Varanasi, Hanumangarhi in Ayodhya and Aliganj in Lucknow draw huge crowds.',
        'Many towns hold shobha yatras with tableaux of Bajrangbali.',
      ],
    },
  },
};
