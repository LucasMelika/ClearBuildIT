import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { trackPageview } from './utils/analytics.js';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    trackPageview(pathname);
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    // The target section may not be rendered yet right after a route change.
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++tries > 20) {
        clearInterval(id);
        el?.scrollIntoView({ block: 'start' });
      }
    }, 50);
    return () => clearInterval(id);
  }, [pathname, hash]);
  return null;
}
import Navbar from './components/Navbar.jsx';
import Home from './Home';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import OfferteFab from './components/OfferteFab.jsx';
import Privacybeleid from './pages/Privacybeleid.jsx';
import AlgemeneVoorwaarden from './pages/AlgemeneVoorwaarden.jsx';
import CookieBeleid from './pages/CookieBeleid.jsx';
import NotFound from './pages/NotFound.jsx';
import AppsPage from './pages/AppsPage.jsx';
import BrandingPage from './pages/BrandingPage.jsx';
import WerkwijzePage from './pages/WerkwijzePage.jsx';
import Werk from './pages/Werk.jsx';
import OverMij from './pages/OverMij.jsx';
import Faq from './pages/Faq.jsx';
import CityPage from './pages/CityPage.jsx';
import WebsitePage from './pages/WebsitePage.jsx';
import { I18nProvider } from './i18n.jsx';

function App() {
  
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/website-laten-maken" element={<WebsitePage />} />
        <Route path="/website-laten-maken/:slug" element={<CityPage />} />
        <Route path="/webdesign-en-branding" element={<BrandingPage />} />
        <Route path="/apps-en-software" element={<AppsPage />} />
        <Route path="/werkwijze" element={<WerkwijzePage />} />
        <Route path="/werk" element={<Werk />} />
        <Route path="/over-mij" element={<OverMij />} />
        <Route path="/veelgestelde-vragen" element={<Faq />} />
        <Route path="/privacybeleid" element={<Privacybeleid />} />
        <Route path="/algemene-voorwaarden" element={<AlgemeneVoorwaarden />} />
        <Route path="/cookie-beleid" element={<CookieBeleid />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <OfferteFab />
      <CookieBanner />
    </>
  );
}

export default function AppWithRouter() {
  return (
    <I18nProvider>
      <Router>
        <App />
      </Router>
    </I18nProvider>
  );
}
