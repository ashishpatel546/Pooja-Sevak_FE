import type { FestivalStoryText } from './types';
import type { FestivalId } from '@/lib/types';

export const STORIES_G: Partial<Record<FestivalId, FestivalStoryText>> = {
  lohri: {
    hi: {
      story: [
        'लोहड़ी पंजाब की सर्दियों का सबसे प्यारा त्योहार है, जो मकर संक्रांति से एक रात पहले मनाया जाता है। पौष की कड़ाके की ठंड के बीच खेतों में गेहूँ की फसल लहलहाने लगती है, और लोग अलाव जलाकर अग्निदेव का धन्यवाद करते हैं कि जाड़ा ढलने को है और अच्छे दिन आने वाले हैं।',
        'लोहड़ी के गीतों में सबसे ज़्यादा नाम दुल्ला भट्टी का आता है। लोक परंपरा के अनुसार वे पंजाब के एक वीर थे, जिन्होंने बेची जा रही गरीब लड़कियों को छुड़ाया और पिता की तरह उनका ब्याह रचाया। यह कथा इतिहास की किताबों से ज़्यादा लोकगीतों में ज़िंदा है, और बच्चे आज भी घर-घर जाकर उन्हीं की याद के गीत गाते हैं।',
        'जिस घर में साल भर के भीतर नई बहू आई हो या बच्चे का जन्म हुआ हो, वहाँ पहली लोहड़ी बड़े चाव से मनाई जाती है। अगली सुबह से माघ का महीना शुरू होता है, जिसे पंजाब में माघी कहते हैं।',
      ],
      customs: [
        'शाम को आँगन या मोहल्ले में लकड़ियों और उपलों का अलाव जलाया जाता है।',
        'लोग अग्नि की परिक्रमा करते हुए उसमें तिल, रेवड़ी, मूँगफली और मक्के के फूले डालते हैं।',
        'बच्चे टोलियों में घर-घर जाकर लोहड़ी के गीत गाते हैं और बदले में गुड़, रेवड़ी या पैसे पाते हैं।',
        'अलाव के चारों ओर ढोल की थाप पर भांगड़ा और गिद्धा होता है।',
        'खाने में मक्की की रोटी, सरसों का साग, गजक और गुड़ की चीज़ें बनती हैं।',
      ],
    },
    en: {
      story: [
        'Lohri is Punjab’s best-loved winter festival, kept on the night before Makar Sankranti. In the deep cold of Paush the wheat is standing green in the fields, and people light a bonfire to thank Agni Dev that the winter is turning and better days are on the way.',
        'The name heard most in Lohri songs is Dulla Bhatti. In folk tradition he was a brave man of Punjab who rescued poor girls being sold away and, like a father, saw them married. The story lives more in folk songs than in history books, and children still sing of him as they go from door to door.',
        'A home that has welcomed a new bride or a newborn during the year keeps its first Lohri with special joy. The next morning begins the month of Magh, which Punjab marks as Maghi.',
      ],
      customs: [
        'In the evening a bonfire of wood and cow-dung cakes is lit in the courtyard or the neighbourhood.',
        'People walk around the fire and offer sesame, revdi, peanuts and popcorn into it.',
        'Children go house to house in groups singing Lohri songs, and are given jaggery, revdi or a little money.',
        'Bhangra and gidda are danced around the fire to the beat of the dhol.',
        'The meal is makki di roti and sarson da saag, with gajak and other jaggery sweets.',
      ],
    },
  },
  pongal: {
    hi: {
      story: [
        'पोंगल तमिलनाडु का फसल-पर्व है, जो तमिल महीने थाई की शुरुआत में चार दिन तक मनाया जाता है। नई फसल घर आने की खुशी में किसान परिवार सूर्यदेव, धरती और उन पशुओं का आभार मानते हैं जिनकी मेहनत से अन्न उपजा। “पोंगल” का अर्थ ही है उफनना, यानी घर में सुख-समृद्धि का भर-भर कर छलकना।',
        'पहला दिन भोगी है, जब पुरानी चीज़ें आग में डालकर नए का स्वागत किया जाता है। दूसरा दिन थाई पोंगल है, जब आँगन में नए चावल को दूध और गुड़ के साथ पकाकर सूर्य को अर्पित करते हैं। तीसरा दिन मट्टू पोंगल गाय-बैलों को समर्पित है, और चौथा कानुम पोंगल अपनों से मिलने-जुलने का दिन है।',
        'मट्टू पोंगल से एक लोककथा जुड़ी है कि भगवान शिव ने अपने वाहन नंदी को धरती पर संदेश लेकर भेजा, पर नंदी ने संदेश उलटा सुना दिया। दंड के रूप में उन्हें धरती पर रहकर किसानों के साथ हल चलाने को कहा गया। इसीलिए इस दिन बैलों का विशेष सम्मान होता है।',
      ],
      customs: [
        'भोगी के दिन घर की सफ़ाई होती है और पुराने सामान को अलाव में जलाया जाता है।',
        'थाई पोंगल पर आँगन में चावल के आटे से कोलम बनाकर, हल्दी की गाँठ बँधी मिट्टी की हाँडी में पोंगल पकाया जाता है।',
        'दूध उफनते ही घर के लोग “पोंगलो पोंगल!” पुकारते हैं और पहला भाग सूर्यदेव को चढ़ाते हैं।',
        'गन्ना, हल्दी और नई फसल पूजा में रखी जाती है और मीठा शक्कर पोंगल प्रसाद में बँटता है।',
        'मट्टू पोंगल पर गाय-बैलों को नहलाकर उनके सींग रँगे जाते हैं; मदुरै के आसपास जल्लीकट्टू होता है।',
        'कानुम पोंगल पर परिवार रिश्तेदारों के यहाँ जाते हैं और कई लोग नदी किनारे या बाहर घूमने निकलते हैं।',
      ],
    },
    en: {
      story: [
        'Pongal is the harvest festival of Tamil Nadu, kept over four days at the start of the Tamil month of Thai. With the new crop home, farming families give thanks to Surya, to the earth and to the cattle whose labour brought in the grain. “Pongal” means boiling over, the home’s plenty spilling past the brim.',
        'The first day is Bhogi, when old things are given to the fire to make room for the new. The second is Thai Pongal, when new rice is cooked with milk and jaggery in the courtyard and offered to the Sun. The third, Mattu Pongal, honours the cattle, and the fourth, Kaanum Pongal, is for visiting family.',
        'A folk tale tied to Mattu Pongal says Shiva sent his bull Nandi to earth with a message, and Nandi delivered it the wrong way round. As a penance he was told to stay on earth and help farmers plough their fields. That is why bullocks are given special honour on this day.',
      ],
      customs: [
        'On Bhogi the house is cleaned and old belongings are burned in a bonfire.',
        'On Thai Pongal a rice-flour kolam is drawn and pongal is cooked in a clay pot tied with fresh turmeric.',
        'As the milk boils over the family calls out “Pongalo Pongal!” and offers the first portion to Surya.',
        'Sugarcane, turmeric and the new harvest are placed for worship, and sweet sakkarai pongal is shared as prasad.',
        'On Mattu Pongal cattle are bathed and their horns painted; around Madurai, Jallikattu is held.',
        'On Kaanum Pongal families visit relatives, and many go out to riverbanks or for a day’s outing.',
      ],
    },
  },
  vaisakhi: {
    hi: {
      story: [
        'बैसाखी के दिन सूर्यदेव मेष राशि में प्रवेश करते हैं और सौर नववर्ष शुरू होता है। पंजाब और उत्तर भारत में यह रबी की फसल, ख़ासकर गेहूँ की कटाई का समय है, इसलिए किसान परिवार इसे धन्यवाद और खुशी के पर्व के रूप में मनाते हैं। बहुत-से लोग इस दिन पवित्र नदियों में स्नान भी करते हैं।',
        'सिख परंपरा में बैसाखी का विशेष स्थान है। सन् 1699 की बैसाखी पर दसवें गुरु, गुरु गोबिंद सिंह जी ने आनंदपुर साहिब में संगत को बुलाया और पूछा कि कौन धर्म के लिए अपना शीश देने को तैयार है। एक-एक करके पाँच सिख आगे आए, जिन्हें पंज प्यारे कहा गया: भाई दया सिंह, भाई धर्म सिंह, भाई हिम्मत सिंह, भाई मोहकम सिंह और भाई साहिब सिंह।',
        'गुरु जी ने खंडे से अमृत तैयार कर पंज प्यारों को छकाया और ख़ालसा पंथ की स्थापना की। फिर उन्होंने स्वयं उन्हीं पाँचों से अमृत ग्रहण किया। इसीलिए सिखों के लिए बैसाखी ख़ालसा के जन्म का दिन है।',
      ],
      customs: [
        'गुरुद्वारों में अखंड पाठ, कीर्तन और अरदास होती है, और लंगर में सब एक पंगत में बैठकर खाते हैं।',
        'कई जगह पंज प्यारों की अगुवाई में नगर कीर्तन निकलता है और अमृत संचार भी होता है।',
        'आनंदपुर साहिब और तलवंडी साबो के दमदमा साहिब में बड़ा जोड़ मेला लगता है।',
        'खेतों में कटाई की शुरुआत होती है, और ढोल पर भांगड़ा व गिद्धा के साथ मेले सजते हैं।',
        'इसी समय असम में बोहाग बिहू, बंगाल में पोहेला बोइशाख, तमिलनाडु में पुथांडु और केरल में विषु मनाया जाता है।',
      ],
    },
    en: {
      story: [
        'On Vaisakhi the Sun enters Mesha and the solar new year begins. In Punjab and across north India it is the season of the rabi harvest, above all wheat, so farming families keep it as a festival of thanks and joy. Many also take a holy dip in rivers on this day.',
        'For Sikhs Vaisakhi holds a special place. On Vaisakhi in 1699 the tenth Guru, Guru Gobind Singh Ji, called the sangat together at Anandpur Sahib and asked who was ready to give their head for the faith. One by one five Sikhs came forward, the Panj Pyare: Bhai Daya Singh, Bhai Dharam Singh, Bhai Himmat Singh, Bhai Mohkam Singh and Bhai Sahib Singh.',
        'The Guru prepared amrit with a khanda, gave it to the Panj Pyare and founded the Khalsa. He then received amrit from those same five. For Sikhs, Vaisakhi is therefore the birth of the Khalsa.',
      ],
      customs: [
        'Gurdwaras hold Akhand Path, kirtan and ardas, and everyone sits together in one line to eat langar.',
        'In many places a Nagar Kirtan is led by the Panj Pyare, and amrit sanchar is held.',
        'Large gatherings take place at Anandpur Sahib and at Damdama Sahib in Talwandi Sabo.',
        'The harvest begins in the fields, and fairs come alive with bhangra and gidda to the dhol.',
        'Around the same time Assam keeps Bohag Bihu, Bengal Pohela Boishakh, Tamil Nadu Puthandu and Kerala Vishu.',
      ],
    },
  },
  vishwakarma_puja: {
    hi: {
      story: [
        'भगवान विश्वकर्मा देवताओं के शिल्पी और वास्तुकार माने जाते हैं। ऋग्वेद में विश्वकर्मा को सृष्टि रचने वाले के रूप में स्मरण किया गया है, और पुराणों की परंपरा में वे देवलोक के भवन, अस्त्र-शस्त्र और रथ गढ़ने वाले हैं। इसीलिए हर कारीगर, शिल्पी और मशीन पर काम करने वाला उन्हें अपना आराध्य मानता है।',
        'कथाओं में उनके बनाए कई अद्भुत कामों का वर्णन आता है: श्रीकृष्ण की द्वारका नगरी, सोने की लंका, पुष्पक विमान, और दधीचि ऋषि की अस्थियों से इंद्र का वज्र। अलग-अलग ग्रंथों और परंपराओं में ये विवरण थोड़े भिन्न मिलते हैं, पर सबका भाव एक है कि हर रचना के पीछे विश्वकर्मा का कौशल है।',
        'बिहार, बंगाल, झारखंड, ओडिशा और पूर्वी उत्तर प्रदेश में यह पूजा कन्या संक्रांति पर होती है। उत्तर भारत के कुछ हिस्सों में विश्वकर्मा पूजा दीपावली के बाद मनाई जाती है, और कहीं-कहीं माघ में विश्वकर्मा जयंती भी मनाते हैं।',
      ],
      customs: [
        'कारख़ानों, वर्कशॉप और दफ़्तरों में सफ़ाई के बाद औज़ारों, मशीनों और वाहनों की पूजा होती है।',
        'उस दिन मशीनें बंद रखी जाती हैं और औज़ारों से काम नहीं लिया जाता।',
        'हाथी पर विराजमान विश्वकर्मा जी की प्रतिमा पंडालों और कारख़ानों में स्थापित की जाती है।',
        'गाड़ियों, ऑटो और ट्रकों को धोकर फूल-माला से सजाया जाता है और उन पर तिलक लगाया जाता है।',
        'पूजा के बाद कामगारों और परिवारों में प्रसाद और भोज बाँटा जाता है।',
        'बंगाल में इस दिन आसमान रंग-बिरंगी पतंगों से भर जाता है।',
      ],
    },
    en: {
      story: [
        'Bhagwan Vishwakarma is held to be the craftsman and architect of the gods. The Rigveda remembers Vishvakarman as the maker of the universe, and in the Puranic tradition he builds the palaces, weapons and chariots of the heavens. So every artisan, builder and machine worker looks to him as their own deity.',
        'The stories credit him with many marvels: Krishna’s city of Dwarka, the golden city of Lanka, the Pushpak Viman, and Indra’s vajra fashioned from the bones of Sage Dadhichi. The details vary between texts and traditions, but the feeling is the same, that Vishwakarma’s skill stands behind every made thing.',
        'In Bihar, Bengal, Jharkhand, Odisha and eastern Uttar Pradesh the puja falls on Kanya Sankranti. In parts of north India Vishwakarma is worshipped the day after Diwali instead, and some places also keep a Vishwakarma Jayanti in Magh.',
      ],
      customs: [
        'Factories, workshops and offices are cleaned, and tools, machines and vehicles are worshipped.',
        'Machines are kept switched off for the day and tools are not put to work.',
        'An image of Vishwakarma seated on an elephant is set up in pandals and on factory floors.',
        'Cars, autos and trucks are washed, garlanded and marked with tilak.',
        'After the puja, prasad and a shared meal are given to workers and their families.',
        'In Bengal the sky fills with kites on this day.',
      ],
    },
  },
  onam: {
    hi: {
      story: [
        'ओणम केरल का सबसे बड़ा पर्व है, जो मलयालम महीने चिंगम में मनाया जाता है। केरल की कथा के अनुसार यहाँ कभी असुर राजा महाबली राज करते थे, जो प्रह्लाद के पौत्र थे। उनके राज में न कोई दुखी था, न कोई झूठ बोलता था, न किसी से छल होता था। लोग आज भी उस समय को सुनहरा युग मानकर याद करते हैं।',
        'महाबली की बढ़ती शक्ति से देवता चिंतित हुए, तब भगवान विष्णु वामन रूप में उनके यज्ञ में पहुँचे और तीन पग धरती माँगी। दो पगों में उन्होंने धरती और आकाश नाप लिए, और तीसरे पग के लिए महाबली ने अपना सिर आगे कर दिया। वामन ने उन्हें पाताल भेजा, पर उनकी दानशीलता से प्रसन्न होकर वर दिया कि वे साल में एक बार अपनी प्रजा से मिलने आ सकेंगे।',
        'ओणम उसी लौटने का उत्सव है। अत्तम से शुरू होकर दस दिन चलने वाला यह पर्व तिरुवोणम पर पूरा होता है, जब माना जाता है कि महाबली हर घर में पधारते हैं। यह नई फसल का भी समय है, इसलिए पूरा केरल खुशहाली में डूबा रहता है।',
      ],
      customs: [
        'अत्तम से हर दिन द्वार पर फूलों की पूकलम बनाई जाती है, जो तिरुवोणम तक बड़ी होती जाती है।',
        'तिरुवोणम पर केले के पत्ते पर ओणम सद्या परोसा जाता है, जिसमें पायसम समेत अनेक व्यंजन होते हैं।',
        'घर के लोग ओणक्कोडी, यानी ओणम के नए कपड़े पहनते हैं; बड़े बच्चों को कपड़े भेंट करते हैं।',
        'कई घरों में मिट्टी से बनी ओणत्तप्पन की आकृति रखकर पूजा होती है; तृक्काकरा के वामन मंदिर में विशेष उत्सव होता है।',
        'नदियों में वल्लम कळि यानी सर्प-नौकाओं की दौड़ होती है, और त्रिशूर में पुलिकळि का बाघ-नृत्य निकलता है।',
        'महिलाएँ घेरा बनाकर तिरुवातिरा नृत्य करती हैं, और लोग झूले व खेलों का आनंद लेते हैं।',
      ],
    },
    en: {
      story: [
        'Onam is Kerala’s greatest festival, kept in the Malayalam month of Chingam. As Kerala tells it, the land was once ruled by the asura king Mahabali, grandson of Prahlada. In his reign no one was in want, no one lied and no one was cheated. People still remember that time as a golden age.',
        'The gods grew uneasy at his rising power, so Vishnu came to his yajna as Vamana and asked for three steps of land. With two steps he measured the earth and the sky, and for the third Mahabali bowed his own head. Vamana sent him to Patala, but pleased by his generosity granted that he could return once a year to see his people.',
        'Onam celebrates that homecoming. Beginning on Atham and running ten days, it reaches its height on Thiruvonam, when Mahabali is believed to visit every home. It is also the harvest season, and all of Kerala is in a festive mood.',
      ],
      customs: [
        'From Atham a flower pookalam is laid at the door each day, growing larger until Thiruvonam.',
        'On Thiruvonam the Onam sadya is served on a banana leaf, a spread of many dishes ending with payasam.',
        'The family wears onakkodi, new clothes for Onam, often given by elders to the young.',
        'Many homes set up clay figures of Onathappan for worship; the Vamana temple at Thrikkakara holds special festivities.',
        'Snake boats race in the vallam kali on the rivers, and Thrissur’s streets fill with the pulikali tiger dance.',
        'Women dance the circular thiruvathira, and families enjoy swings and games.',
      ],
    },
  },
  mahavir_jayanti: {
    hi: {
      story: [
        'महावीर जयंती जैन धर्म के चौबीसवें तीर्थंकर भगवान महावीर का जन्मकल्याणक है। जैन परंपरा के अनुसार उनका जन्म वैशाली के पास कुंडग्राम में राजा सिद्धार्थ और रानी त्रिशला के घर हुआ। बचपन का नाम वर्धमान था। उनके जन्म से पहले माता त्रिशला ने शुभ स्वप्न देखे थे; श्वेतांबर परंपरा में 14 और दिगंबर परंपरा में 16 स्वप्नों का वर्णन है।',
        'राजसी जीवन छोड़कर वर्धमान ने लगभग 30 वर्ष की आयु में दीक्षा ली और साढ़े बारह वर्ष तक कठोर तप और मौन साधना की। इसके बाद उन्हें केवलज्ञान प्राप्त हुआ, और वे “महावीर” और “जिन” कहलाए, यानी जिन्होंने अपने भीतर के विकारों को जीत लिया।',
        'उन्होंने अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य और अपरिग्रह का मार्ग बताया, और अनेकांतवाद के रूप में यह सिखाया कि सत्य को अनेक दृष्टियों से देखा जा सकता है। पावापुरी में उनका निर्वाण हुआ। यह दिन उनके संदेश को जीवन में उतारने का दिन है।',
      ],
      customs: [
        'जैन मंदिरों में भगवान महावीर की प्रतिमा का जल और दूध से अभिषेक होता है।',
        'प्रतिमा को रथ या पालकी में विराजमान कर शोभायात्रा निकाली जाती है, जिसमें भजन गाए जाते हैं।',
        'मुनियों और विद्वानों के प्रवचन होते हैं, जिनमें महावीर स्वामी के उपदेशों का पाठ होता है।',
        'कई श्रद्धालु उपवास या एकासन रखते हैं और सात्विक भोजन लेते हैं।',
        'अन्न, वस्त्र और दवाइयों का दान होता है, और कई जगह पशु-पक्षियों की सेवा की जाती है।',
        'बिहार में कुंडलपुर, वैशाली और पावापुरी के तीर्थों पर बड़ी संख्या में श्रद्धालु पहुँचते हैं।',
      ],
    },
    en: {
      story: [
        'Mahavir Jayanti is the janma kalyanak, the birth, of Bhagwan Mahavir, the 24th Tirthankara of Jainism. In Jain tradition he was born at Kundagrama near Vaishali to King Siddhartha and Queen Trishala, and was named Vardhamana. Before his birth Trishala saw auspicious dreams: the Shvetambara tradition counts 14, the Digambara 16.',
        'Leaving royal life behind, Vardhamana took diksha at about 30 and spent twelve and a half years in hard austerity and silent practice. He then attained kevala jnana and came to be called Mahavir and Jina, one who has conquered the passions within.',
        'He taught the path of ahimsa, truth, non-stealing, brahmacharya and aparigraha, and through anekantavada taught that truth can be seen from many sides. He attained nirvana at Pavapuri. The day is kept by trying to live his teaching.',
      ],
      customs: [
        'In Jain temples the image of Bhagwan Mahavir is given abhishek with water and milk.',
        'The image is carried in a chariot or palanquin in a shobha yatra, with bhajans along the way.',
        'Monks and scholars give pravachan, and Mahavir Swami’s teachings are read aloud.',
        'Many devotees fast or keep ekasan, taking a single simple meal.',
        'Food, clothes and medicines are given in charity, and in many places animals and birds are cared for.',
        'In Bihar, large numbers of pilgrims visit Kundalpur, Vaishali and Pavapuri.',
      ],
    },
  },
  rang_panchami: {
    hi: {
      story: [
        'होलिका दहन के पाँच दिन बाद, चैत्र कृष्ण पंचमी को रंग पंचमी मनाई जाती है। कई जगह होली का उत्सव इसी दिन पूरा माना जाता है। मालवा, ख़ासकर इंदौर और उज्जैन, और महाराष्ट्र में रंग खेलने का असली दिन यही है, जब गलियाँ एक बार फिर गुलाल से भर जाती हैं।',
        'लोक मान्यता है कि रंग पंचमी पर देवता स्वयं धरती पर रंग खेलने आते हैं। इसलिए रंग सबसे पहले भगवान को अर्पित किया जाता है, और हवा में उड़ता गुलाल देवताओं को आमंत्रण और उनके आशीर्वाद का प्रतीक माना जाता है। कई मंदिरों में इस दिन भगवान का रंगों से विशेष श्रृंगार होता है।',
        'इस पर्व की कोई एक शास्त्रीय कथा नहीं है; यह मुख्यतः लोक परंपरा से चला आ रहा उत्सव है। कई जगह इसे श्रीकृष्ण और राधा की होली से भी जोड़ते हैं।',
      ],
      customs: [
        'सुबह पूजा में भगवान को गुलाल और अबीर चढ़ाकर ही रंग खेलना शुरू किया जाता है।',
        'इंदौर में गेर निकलती है, जिसमें शहर की सड़कों पर रंग और पानी की बौछारें उड़ाई जाती हैं।',
        'महाराष्ट्र में कई जगह होली के बाद असली रंग इसी दिन खेला जाता है, और मोहल्लों में टोलियाँ निकलती हैं।',
        'घरों में पूरनपोली, गुझिया और ठंडाई जैसे पकवान बनते हैं।',
        'मंदिरों में भगवान का रंग-बिरंगा श्रृंगार और भजन-कीर्तन होता है।',
      ],
    },
    en: {
      story: [
        'Rang Panchami falls on Chaitra Krishna Panchami, five days after Holika Dahan. In many places it is treated as the close of the Holi festival. In Malwa, especially Indore and Ujjain, and in Maharashtra, this is the real day for playing colours, when the lanes fill with gulal once more.',
        'Folk belief holds that on Rang Panchami the gods themselves come down to play with colour. So colour is offered first to the deity, and gulal flying in the air is taken as an invitation to the gods and a sign of their blessing. Many temples give the deity a special colourful shringar on this day.',
        'There is no single scriptural story behind the day; it comes mainly from folk tradition. In some places it is also linked with the Holi of Krishna and Radha.',
      ],
      customs: [
        'Gulal and abir are offered to the deity in the morning puja before anyone plays colours.',
        'Indore takes out its Ger, a procession that sprays colour and water through the city streets.',
        'In many parts of Maharashtra the main play of colours is kept for this day, with groups going round the neighbourhood.',
        'Homes make dishes such as puran poli, gujiya and thandai.',
        'Temples dress the deity in bright colours and hold bhajan and kirtan.',
      ],
    },
  },
  dev_deepawali: {
    hi: {
      story: [
        'कार्तिक पूर्णिमा की रात काशी में देव दीपावली मनाई जाती है, जिसे देवताओं की दीपावली कहा जाता है। मान्यता है कि इस रात देवता स्वयं गंगा स्नान के लिए काशी के घाटों पर उतरते हैं, और उनके स्वागत में पूरा शहर दीयों से जगमगा उठता है।',
        'शिव पुराण की कथा है कि तारकासुर के तीन पुत्रों ने आकाश, अंतरिक्ष और धरती पर घूमने वाले तीन नगर बनाए थे, जिन्हें त्रिपुर कहा गया। उनके अत्याचार से देवता त्रस्त थे। जब तीनों नगर एक सीध में आए, तब भगवान शिव ने एक ही बाण से उन्हें भस्म कर दिया और त्रिपुरारी कहलाए।',
        'त्रिपुर के अंत की खुशी में देवताओं ने दीप जलाकर उत्सव मनाया, इसीलिए कार्तिक पूर्णिमा को त्रिपुरारी पूर्णिमा भी कहते हैं। यही दिन कार्तिक मास के स्नान-व्रत का समापन भी है।',
      ],
      customs: [
        'काशी के घाटों पर, गंगा के किनारे-किनारे, लाखों दीये एक साथ जलाए जाते हैं।',
        'संध्या को दशाश्वमेध घाट समेत कई घाटों पर भव्य गंगा आरती होती है।',
        'भोर में गंगा स्नान कर दान किया जाता है, और शाम को पत्तों के दोनों में दीप रखकर गंगा में प्रवाहित करते हैं।',
        'घरों में भी आँगन, द्वार और तुलसी के पास दीप जलाए जाते हैं।',
        'इसी दिन सिख गुरु नानक देव जी का प्रकाश पर्व मनाते हैं, और ओडिशा में बोइत बंदाण होता है।',
      ],
    },
    en: {
      story: [
        'Dev Deepawali is kept in Kashi on the night of Kartik Purnima and is called the Diwali of the gods. It is believed that on this night the gods themselves come down to the ghats of Kashi to bathe in the Ganga, and the whole city glows with lamps to welcome them.',
        'The Shiva Purana tells that the three sons of Tarakasura built three flying cities, in the sky, the middle air and on earth, known as Tripura. Their cruelty troubled the gods. When the three cities came into one line, Shiva destroyed them all with a single arrow and became known as Tripurari.',
        'The gods lit lamps in joy at Tripura’s fall, which is why Kartik Purnima is also called Tripurari Purnima. The day also closes the month-long Kartik bathing vow.',
      ],
      customs: [
        'Lakhs of diyas are lit together along the ghats of Kashi, all down the Ganga’s bank.',
        'In the evening a grand Ganga Aarti is held at Dashashwamedh and other ghats.',
        'People bathe in the Ganga at dawn and give daan, and in the evening float lamps in leaf cups on the river.',
        'At home, lamps are lit in the courtyard, at the door and beside the tulsi.',
        'Sikhs keep the Prakash Purab of Guru Nanak Dev Ji on this day, and Odisha celebrates Boita Bandana.',
      ],
    },
  },
};
