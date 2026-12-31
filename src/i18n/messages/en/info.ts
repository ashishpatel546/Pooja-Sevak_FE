// English strings for the "info" namespace: /about, /contact and /faq.
// Long bodies use the <Prose> markup (src/components/info/prose.tsx):
// blank line = paragraph, "- " = bullet, **bold**, [label](/path), {placeholders}.
const info = {
  // ───────────── About ─────────────
  'about.meta.title': 'About us',
  'about.meta.description':
    'Pooja Sevak helps families book verified pandits for pujas at home anywhere a pandit serves in India, or live online from anywhere in the world.',
  'about.breadcrumb': 'About us',
  'about.title': 'About Pooja Sevak',
  'about.lead':
    'Every family has its sacred occasions — a griha pravesh, a child’s namkaran, a grandparent’s shraddh. Pooja Sevak makes it simple to find a trusted pandit ji for them, whether you live down the road from your family temple or on the other side of the world.',

  'about.what.title': 'What we do',
  'about.what.body':
    'Pooja Sevak is a Hindi-first platform for booking verified pandits. You can invite a pandit ji to perform a puja **at your home**, wherever in India a verified pandit serves your area — or book a **live online puja** and join by video with your family from anywhere.\n\nFor every puja we explain what it means, how long it takes and the samagri it usually needs, and each pandit shows their own dakshina up front. Alongside bookings, we keep a daily panchang and **Smaran** — gentle reminders for the sacred days you keep and the punyatithi of loved ones you remember.',

  'about.how.title': 'How it works',
  'about.how.step1.title': 'Choose your puja and pandit',
  'about.how.step1.text':
    'Read about the ritual, then pick a verified pandit who serves your address — or one who performs it online. Their dakshina, languages and reviews are shown before you book.',
  'about.how.step2.title': 'Share your sankalp and pay',
  'about.how.step2.text':
    'Pick a date and time, add your family’s names and gotra for the sankalp, and pay securely online through Razorpay. Your booking is confirmed as soon as payment succeeds.',
  'about.how.step3.title': 'Pandit ji comes, or you join online',
  'about.how.step3.text':
    'For a home puja, pandit ji comes to your address at the muhurat. For an online puja, a private video link appears on your booking shortly before the puja begins.',
  'about.how.step4.title': 'Stay connected to the calendar',
  'about.how.step4.text':
    'After the puja you can leave a review. Keep the panchang handy and let Smaran remind you of ekadashi, purnima, shraddh and other days that matter to your family.',

  'about.verify.title': 'How we verify pandits',
  'about.verify.body':
    'A pandit is shown to devotees only after verification. Each pandit ji signs up with a verified email and mobile number, completes identity verification (KYC) with their Aadhaar details — of which we keep only the last 4 digits — and sets up a profile with the pujas they perform, their dakshina, working hours and the area they travel to.\n\nOur team reviews pandit profiles and can withdraw verification at any time, for example after a complaint. Devotees can review a pandit only after a completed puja, so the ratings you see come from real bookings.\n\nVerification tells you who a pandit is; it is not a judgement of their scholarship or tradition. Read their profile and reviews, and speak with them about how they perform the ritual.',

  'about.values.title': 'What we value',
  'about.values.body':
    '- **Shraddha first.** A puja is an act of faith, not a transaction. We want every ritual to feel complete and unhurried.\n- **Clear dakshina.** You see the pandit’s dakshina, and any platform fee, before you pay. Nothing is hidden. If a paid booking is cancelled before the puja is complete, you get a full refund.\n- **Respect for every tradition.** Customs differ by region and family. Pandits perform rituals as per their own parampara, and you can tell them about your family’s ways.\n- **Your family’s privacy.** Names, gotra and remembrances are shared only with the pandit performing your puja. We don’t sell your data. Read our [Privacy Policy](/privacy).\n- **Hindi first.** The whole platform works in Hindi, with English one tap away.',

  'about.company.title': 'Who runs Pooja Sevak',
  'about.company.text': 'Pooja Sevak is developed and operated by {company}.',
  'about.company.contact': 'Company and contact details',
  'about.cta.title': 'Ready to book a puja?',
  'about.cta.text': 'Explore the pujas we offer, or invite a pandit ji to join you online.',
  'about.cta.pujas': 'See all pujas',
  'about.cta.online': 'Online puja',
  'about.cta.pandit': 'Are you a pandit? Join Pooja Sevak',

  // ───────────── Contact ─────────────
  'contact.meta.title': 'Contact us',
  'contact.meta.description':
    'Write to the Pooja Sevak team for help with a booking, payment, refund or your account, or to join as a pandit.',
  'contact.breadcrumb': 'Contact',
  'contact.title': 'Contact us',
  'contact.lead':
    'Questions about a booking, a payment or your account? We’re happy to help. Send us a WhatsApp message, call or write, and a member of our team will reply.',
  'contact.email.title': 'Email',
  'contact.email.text': 'The best way to reach us, for anything at all.',
  'contact.phone.title': 'Phone',
  'contact.whatsapp.title': 'WhatsApp',
  'contact.whatsapp.text': 'Chat with us. Often the quickest way to get help with a booking.',
  'contact.address.title': 'Postal address',
  'contact.response':
    'We usually reply within {hours} hours, often sooner. Replies may be slower on major festival days.',
  'contact.tips.title': 'Help us help you faster',
  'contact.tips.body':
    '- Mention your booking ID if your question is about a booking. You’ll find it on the booking page.\n- For a payment or refund, include the payment reference from your bank or Razorpay receipt.\n- If you write by email, use the address registered on your account.',
  'contact.quick.title': 'You may find your answer here',
  'contact.quick.faq': 'Frequently asked questions',
  'contact.quick.refund': 'Cancellation & refund policy',
  'contact.quick.bookings': 'My bookings',
  'contact.pandit.title': 'For pandits',
  'contact.pandit.body':
    'Want to offer your services on Pooja Sevak? [Create a pandit account](/signup?role=pandit) and complete your profile, or write to us with any questions.',
  'contact.grievance':
    'For complaints about your personal data, see the Grievance Officer section of our [Privacy Policy](/privacy#grievance).',
  'contact.gstin': 'GSTIN',

  // WhatsApp form (opens WhatsApp with the message filled in; nothing is sent to our servers)
  'contact.wa.title': 'Message us on WhatsApp',
  'contact.wa.lead': 'Fill in a few details and we’ll open WhatsApp with your message ready to send.',
  'contact.wa.name': 'Your name',
  'contact.wa.phone': 'Mobile number',
  'contact.wa.optional': '(optional)',
  'contact.wa.topic': 'What do you need help with?',
  'contact.wa.topic.booking': 'Help with a booking',
  'contact.wa.topic.online': 'Problem with an online puja',
  'contact.wa.topic.payment': 'Payment or refund',
  'contact.wa.topic.pandit': 'I want to join as a pandit',
  'contact.wa.topic.other': 'Something else',
  'contact.wa.booking': 'Booking ID',
  'contact.wa.bookingHint': 'Shown on your booking page. Helps us find it quickly.',
  'contact.wa.message': 'Your message',
  'contact.wa.messagePlaceholder': 'Tell us what happened and how we can help…',
  'contact.wa.submit': 'Continue on WhatsApp',
  'contact.wa.submitHint': 'WhatsApp opens with your message. Just tap send.',
  'contact.wa.opened': 'WhatsApp should now be open with your message. Tap send there to reach us.',
  'contact.wa.openAgain': 'Didn’t open? Try again',
  'contact.wa.error.name': 'Please enter your name.',
  'contact.wa.error.phone': 'Please enter a valid mobile number, or leave it blank.',
  'contact.wa.error.message': 'Please write your message.',
  'contact.qr.caption': 'Scan to message us on WhatsApp',
  'contact.qr.hint': 'Open your phone camera and point it at the code.',
  'contact.qr.alt': 'QR code: opens a WhatsApp chat with Pooja Sevak on {phone}',

  // ───────────── FAQ ─────────────
  'faq.meta.title': 'Frequently asked questions',
  'faq.meta.description':
    'Answers about booking a pandit on Pooja Sevak: home and online pujas, samagri, payment, cancellation and refunds, reminders, panchang and pandit verification.',
  'faq.breadcrumb': 'FAQ',
  'faq.title': 'Frequently asked questions',
  'faq.lead': 'Quick answers about booking, payments and the panchang. Can’t find yours? [Contact us](/contact).',
  'faq.group.booking': 'Booking a puja',
  'faq.group.payment': 'Payment, cancellation and refunds',
  'faq.group.calendar': 'Reminders and panchang',
  'faq.group.pandits': 'About our pandits',

  'faq.group.tools': 'Kundali, milan and muhurat',
  'faq.kundaliFree.q': 'Is the kundali really free?',
  'faq.kundaliFree.a':
    'Yes. The lagna, rashi, nakshatra and lagna chart are shown without signing in, and nothing is saved. The full report — dasha, doshas, yogas and a PDF — is free with a free account, with a few new reports each month. Make yours on the [Janam Kundali](/kundali) page.',
  'faq.kundaliMethod.q': 'How is the kundali calculated?',
  'faq.kundaliMethod.a':
    'With the sidereal zodiac and Lahiri (Chitrapaksha) ayanamsa, whole-sign houses and Vimshottari dasha. Graha and lagna positions are checked against Swiss Ephemeris. An exact birth time gives an exact lagna.',
  'faq.milanScore.q': 'How many gunas should match in kundali milan?',
  'faq.milanScore.a':
    'Tradition accepts 18 or more of the 36 gunas, and Nadi, Bhakoot and Manglik dosha are read alongside the score. The result is for guidance only; please decide with a learned pandit ji. See [Kundali Milan](/kundali-milan).',
  'faq.muhuratFinal.q': 'Can I fix a wedding or griha pravesh date from the muhurat list?',
  'faq.muhuratFinal.a':
    'Use the [muhurat finder](/muhurat) to shortlist dates for your city. Your pandit ji fixes the final muhurat, also reading both kundalis and the lagna for the ceremony.',
  'faq.birthPrivacy.q': 'Are my birth details kept private?',
  'faq.birthPrivacy.a':
    'Yes. The quick preview is not saved at all. Full reports stay in your account, visible only to you (and to a pandit ji only if you attach one to a booking), and you can remove them at any time.',

  'faq.book.q': 'How do I book a puja?',
  'faq.book.a':
    'Choose a puja from [All pujas](/pujas), pick a verified pandit who serves your address (or performs it online), select a date and time, add your sankalp details and pay online. Your booking is confirmed as soon as the payment succeeds. Pujas must be booked at least 2 hours in advance.',

  'faq.area.q': 'Where can I book a pandit for a puja at home?',
  'faq.area.a':
    'Anywhere in India that a verified pandit serves. Each pandit sets how far they travel; when you save your address, we show only the pandits who cover it. If no one serves your area yet, you can still book an [online puja](/online).',

  'faq.online.q': 'I live outside India. Can I take part in a puja?',
  'faq.online.a':
    'Yes. Book an [online puja](/online): a verified pandit performs it live on video, with your family’s names and gotra in the sankalp. A private video link appears on your booking shortly before the puja begins. Booking times are in IST, and we show the matching time where you are. Prasad is not shipped for online pujas.',

  'faq.samagri.q': 'Who arranges the samagri?',
  'faq.samagri.a':
    'Each puja page has our standard samagri list, and your pandit may add an extra list of their own. Agree with them who arranges what, and use the notes in your booking to say what you already have at home.',

  'faq.verify.q': 'Why do I need to verify my email and mobile number before booking?',
  'faq.verify.a':
    'So your pandit can reach you on the day — for directions or a last-minute samagri check — and so booking confirmations, refunds and reminders reach you. It also keeps fake bookings away from pandits. Verification takes a minute, from a code sent to each.',

  'faq.pay.q': 'How do I pay? Is it safe?',
  'faq.pay.a':
    'You pay online when you book, through Razorpay — by UPI, card, net banking or wallet. Your card and bank details go directly to Razorpay; we never see or store them. A platform fee may apply on top of the dakshina; it is always shown before you pay, and nothing else is added.',

  'faq.cancel.q': 'Can I cancel a booking? Will I get a refund?',
  'faq.cancel.a':
    'Yes. You can cancel from [My bookings](/bookings) at any time until the puja is marked complete. If you had paid, the full amount is refunded automatically — no cancellation fee. The same applies if the pandit or we cancel. See the [Cancellation & Refund Policy](/refund-policy).',

  'faq.refund.q': 'How long does a refund take?',
  'faq.refund.a':
    'The refund is issued the moment the booking is cancelled and goes back to your original payment method, typically within 5–7 business days depending on your bank. You’ll get an email and an in-app notification when it is issued.',

  'faq.smaran.q': 'What is Smaran?',
  'faq.smaran.a':
    'Smaran is our reminder service. Choose the sacred days you keep — ekadashi, purnima, pradosh and more — and add loved ones whose punyatithi you remember; we work out the tithi each year and remind you by email or in the app. Set it up in [Reminders](/reminders).',

  'faq.panchang.q': 'For which place is the panchang calculated?',
  'faq.panchang.a':
    'For the place you choose. Sunrise, tithi and nakshatra change with location, so you can pick your city or, if you allow it, use your device’s location. See today’s [panchang](/panchang).',

  'faq.pandits.q': 'How are pandits verified?',
  'faq.pandits.a':
    'Every pandit verifies their email and mobile, completes identity verification (KYC) with their Aadhaar details and sets up a profile with their pujas, dakshina and service area. Our team reviews profiles and can withdraw verification at any time. Only verified pandits are shown, and only devotees with a completed puja can review them.',

  'faq.fee.q': 'How much of my payment goes to the pandit?',
  'faq.fee.a':
    'Most of it. Pooja Sevak keeps a small platform commission from each booking to run the service, and the rest goes to the pandit ji.',

  'faq.join.q': 'I am a pandit. How do I join?',
  'faq.join.a':
    '[Create a pandit account](/signup?role=pandit), verify your email and mobile, complete KYC, then add the pujas you perform with your dakshina, working hours and how far you travel. You can also choose to offer online pujas. Once verified, devotees can find and book you.',
} satisfies Record<string, string>;

export default info;
