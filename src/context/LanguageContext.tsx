import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand & Header
    'brand.name': 'TinyScientist',
    'brand.tagline': 'Learn. Read. Discover. Grow.',
    'header.searchPlaceholder': 'Search activities, books, experiments, questions...',
    'header.searchButton': 'Search',
    'header.langSelect': 'Language',
    'header.adminAccess': 'Admin Panel',

    // Navigation
    'nav.home': 'Home',
    'nav.activities': 'Printable Activities',
    'nav.experiments': 'Experiments',
    'nav.books': 'Books Catalog',
    'nav.libraryFinder': 'Library Finder',
    'nav.askScientist': 'Ask a College Scientist',
    'nav.forParents': 'For Parents',
    'nav.forVolunteers': 'For Volunteers',
    'nav.donate': 'Donate',
    'nav.aboutUs': 'About Us',

    // Hero Section
    'hero.headline': 'Big discoveries start with small questions.',
    'hero.message': 'TinyScientist gives children free science activities, printable coloring pages, safe experiments, educational books, and answers to their biggest science questions.',
    'hero.btnExplore': 'Start Exploring',
    'hero.btnFindBook': 'Find a Book',

    // Card Titles
    'cards.printableActivities': 'Printable Activities',
    'cards.printableActivitiesDesc': 'Coloring pages, puzzle sheets, anatomy diagrams & STEM challenges for all age groups.',
    'cards.scienceExperiments': 'Science Experiments',
    'cards.scienceExperimentsDesc': 'Safe, simple hands-on science experiments children can do with parents or teachers.',
    'cards.freeBooks': 'Free Science Books',
    'cards.freeBooksDesc': 'Curated catalog of public-domain, open-licensed, and public library recommended STEM books.',
    'cards.libraryFinder': 'Library Finder',
    'cards.libraryFinderDesc': 'Locate recommended science books in your local public library system fast.',
    'cards.askScientist': 'Ask a College Scientist',
    'cards.askScientistDesc': 'Children ask general science questions and watch fun video answers from college mentors.',
    'cards.forParents': 'For Parents',
    'cards.forParentsDesc': 'Reading guidance, experiment safety tips, screen-time balance, and FAQs.',

    // Common UI
    'common.explore': 'Explore',
    'common.learnMore': 'Learn More',
    'common.downloadPdf': 'Download PDF',
    'common.print': 'Print Sheet',
    'common.difficulty': 'Difficulty',
    'common.ageGroup': 'Age Group',
    'common.topic': 'Topic',
    'common.materials': 'Materials Needed',
    'common.safetyNotice': 'Adult Supervision Required',
    'common.readOnline': 'Read Online',
    'common.findAtLibrary': 'Find at My Library',
    'common.submitQuestion': 'Ask a Question',
    'common.submitReview': 'Write a Review',
    'common.submitVolunteer': 'Apply to Volunteer',
    'common.close': 'Close',
    'common.loading': 'Loading...',
    'common.approvedBadge': 'Medically & Educationally Reviewed',
    'common.safetyWarning': 'Safety First!',
    'common.searchNoResults': 'No items match your search. Try different keywords or filters!',

    // Footer
    'footer.disclaimer': 'TinyScientist provides general science and health education. It does not diagnose medical conditions or replace advice from a licensed healthcare professional.',
    'footer.rights': 'All rights reserved. Free for non-commercial educational use by families, schools, and libraries.',
    'footer.quickLinks': 'Quick Links',
    'footer.legalSafety': 'Legal & Child Safety',
    'footer.privacyPolicy': 'Privacy Policy (COPPA)',
    'footer.termsOfUse': 'Terms of Use',
    'footer.childSafety': 'Child Safety Policy',
    'footer.disclaimerLink': 'Educational & Medical Disclaimer',
    'footer.accessibility': 'Accessibility Statement',
    'footer.transparency': 'Donation Transparency',
  },
  es: {
    // Brand & Header
    'brand.name': 'TinyScientist',
    'brand.tagline': 'Aprende. Lee. Descubre. Crece.',
    'header.searchPlaceholder': 'Buscar actividades, libros, experimentos, preguntas...',
    'header.searchButton': 'Buscar',
    'header.langSelect': 'Idioma',
    'header.adminAccess': 'Panel de Admin',

    // Navigation
    'nav.home': 'Inicio',
    'nav.activities': 'Actividades Imprimibles',
    'nav.experiments': 'Experimentos',
    'nav.books': 'Catálogo de Libros',
    'nav.libraryFinder': 'Buscador de Bibliotecas',
    'nav.askScientist': 'Pregunta a un Científico Universitario',
    'nav.forParents': 'Para Padres',
    'nav.forVolunteers': 'Voluntarios',
    'nav.donate': 'Donar',
    'nav.aboutUs': 'Sobre Nosotros',

    // Hero Section
    'hero.headline': 'Los grandes descubrimientos comienzan con preguntas pequeñas.',
    'hero.message': 'TinyScientist ofrece a los niños actividades científicas gratuitas, páginas para colorear imprimibles, experimentos seguros, libros educativos y respuestas a sus preguntas más grandes sobre la ciencia.',
    'hero.btnExplore': 'Empieza a Explorar',
    'hero.btnFindBook': 'Buscar un Libro',

    // Card Titles
    'cards.printableActivities': 'Actividades Imprimibles',
    'cards.printableActivitiesDesc': 'Páginas para colorear, rompecabezas, diagramas de anatomía y retos STEM para todas las edades.',
    'cards.scienceExperiments': 'Experimentos Científicos',
    'cards.scienceExperimentsDesc': 'Experimentos prácticos y seguros que los niños pueden hacer junto a sus padres o maestros.',
    'cards.freeBooks': 'Libros Científicos Gratuitos',
    'cards.freeBooksDesc': 'Catálogo curado de libros STEM de dominio público, licencias abiertas y recomendados por bibliotecas públicas.',
    'cards.libraryFinder': 'Buscador de Bibliotecas',
    'cards.libraryFinderDesc': 'Encuentra libros recomendados de ciencia en tu biblioteca pública local rápidamente.',
    'cards.askScientist': 'Pregunta a un Científico Universitario',
    'cards.askScientistDesc': 'Los niños envían preguntas científicas generales y ven divertidos videos con respuestas de estudiantes universitarios.',
    'cards.forParents': 'Para Padres',
    'cards.forParentsDesc': 'Guías de lectura, consejos de seguridad para experimentos, tiempo de pantalla y preguntas frecuentes.',

    // Common UI
    'common.explore': 'Explorar',
    'common.learnMore': 'Saber más',
    'common.downloadPdf': 'Descargar PDF',
    'common.print': 'Imprimir Hoja',
    'common.difficulty': 'Dificultad',
    'common.ageGroup': 'Grupo de Edad',
    'common.topic': 'Tema',
    'common.materials': 'Materiales Necesarios',
    'common.safetyNotice': 'Se Requiere Supervisión de un Adulto',
    'common.readOnline': 'Leer en Línea',
    'common.findAtLibrary': 'Buscar en mi Biblioteca',
    'common.submitQuestion': 'Hacer una Pregunta',
    'common.submitReview': 'Escribir Reseña',
    'common.submitVolunteer': 'Solicitar Voluntariado',
    'common.close': 'Cerrar',
    'common.loading': 'Cargando...',
    'common.approvedBadge': 'Revisado Médica y Educativamente',
    'common.safetyWarning': '¡Seguridad Primero!',
    'common.searchNoResults': 'No encontramos resultados con esa búsqueda. ¡Intenta con otras palabras o filtros!',

    // Footer
    'footer.disclaimer': 'TinyScientist ofrece educación científica y de salud general. No diagnostica condiciones médicas ni reemplaza la asesoría de un profesional de la salud con licencia.',
    'footer.rights': 'Todos los derechos reservados. Uso gratuito no comercial para familias, escuelas y bibliotecas.',
    'footer.quickLinks': 'Enlaces Rápidos',
    'footer.legalSafety': 'Legal y Seguridad Infantil',
    'footer.privacyPolicy': 'Política de Privacidad (COPPA)',
    'footer.termsOfUse': 'Términos de Uso',
    'footer.childSafety': 'Política de Seguridad Infantil',
    'footer.disclaimerLink': 'Aviso Legal Educativo y Médico',
    'footer.accessibility': 'Declaración de Accesibilidad',
    'footer.transparency': 'Transparencia de Donaciones',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('ts_language');
    return (saved === 'es' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('ts_language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
