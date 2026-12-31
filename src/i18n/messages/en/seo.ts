// English strings for the "seo" namespace: page titles/descriptions for search
// engines and social previews, breadcrumb labels and structured-data text.
const seo = {
  'home.title': 'Pooja Sevak — puja vidhi, mantras, kundali, muhurat and panchang',
  'breadcrumb.home': 'Home',
  'breadcrumb.pujas': 'Pujas',
  'puja.title': '{name} vidhi — every step, mantra and meaning',
  // Search name for catalog names without a ritual word (Rudrabhishek → Rudrabhishek Puja).
  'puja.searchName': '{name} Puja',
  'puja.description':
    'Read the full vidhi of {name} for free: what to do at each step, which mantra to say and what it means, with the samagri list.',
  'pandit.title': '{name} — pandit ji in {city}',
  'pandit.titleNoCity': '{name} — verified pandit ji',
  'pandit.description':
    'See the pujas, dakshina and reviews of {name}, and book a home or online puja on Pooja Sevak.',
  'og.alt': 'Pooja Sevak — puja vidhi, mantras, kundali, muhurat and panchang',
  'org.areaServed': 'India',
  'book.title': 'Book a puja',
  'language.label': 'Read this page in',
} satisfies Record<string, string>;

export default seo;
