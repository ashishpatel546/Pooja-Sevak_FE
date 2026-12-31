import type en from '../en/seo';

// हिन्दी — must define every key in ../en/seo.ts (tsc enforces it).
const seo: Record<keyof typeof en, string> = {
  'home.title': 'पूजा सेवक — पूजा विधि, मंत्र, कुंडली, मुहूर्त और पंचांग',
  'breadcrumb.home': 'मुख्य पृष्ठ',
  'breadcrumb.pujas': 'पूजाएँ',
  'puja.title': '{name} विधि — हर चरण, मंत्र और अर्थ हिन्दी में',
  'puja.searchName': '{name} पूजा',
  'puja.description':
    '{name} की पूरी विधि निःशुल्क पढ़िए: हर चरण में क्या करना है, कौन-सा मंत्र बोलना है और उसका अर्थ, साथ में सामग्री की सूची।',
  'pandit.title': '{name} — {city} में पंडित जी',
  'pandit.titleNoCity': '{name} — सत्यापित पंडित जी',
  'pandit.description':
    '{name} की पूजाएँ, दक्षिणा और समीक्षाएँ देखें, और पूजा सेवक पर घर पर या ऑनलाइन पूजा बुक करें।',
  'og.alt': 'पूजा सेवक — पूजा विधि, मंत्र, कुंडली, मुहूर्त और पंचांग',
  'org.areaServed': 'भारत',
  'book.title': 'पूजा बुक करें',
  'language.label': 'यह पृष्ठ पढ़ें',
};

export default seo;
