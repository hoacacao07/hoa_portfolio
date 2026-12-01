import React from 'react';
import MainPage from './pages/Main.jsx';
import ProjectsPage from './pages/Projects.jsx';
import ExperiencePage from './pages/Experience.jsx';
import ContactPage from './pages/Contact.jsx';
import CaseStudyPage from './pages/CaseStudy.jsx';
import LandingPage from './pages/Landing.jsx';

const DEFAULT_DESC = 'Minh Hoa Vu, CS student at the University of South Florida building LLM pipelines, computer vision systems and health AI models.';

// Each path maps to [page, document title, optional meta description]. Links are plain <a href="/projects"> etc.
const ROUTES = {
  '/': [MainPage, 'Hoa · AI Engineer Portfolio'],
  '/projects': [ProjectsPage, 'Projects · Minh Hoa Vu'],
  '/experience': [ExperiencePage, 'Experience · Minh Hoa Vu', 'Internships, research and leadership roles held by Minh Hoa Vu.'],
  '/contact': [ContactPage, 'Contact · Hoa'],
  '/case-study': [CaseStudyPage, 'SASE Delivery Robot · Case Study'],
  '/landing': [LandingPage, 'Hoa · AI Engineer'],
};

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const [Page, title, desc] = ROUTES[path] || ROUTES['/'];
  React.useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', desc || DEFAULT_DESC);
  }, [title, desc]);
  return <Page />;
}
