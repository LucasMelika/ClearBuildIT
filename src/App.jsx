import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { trackPageview } from './utils/analytics.js';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
    trackPageview(pathname);
  }, [pathname]);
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
import ContentPage from './pages/ContentPage.jsx';
import Werk from './pages/Werk.jsx';
import OverMij from './pages/OverMij.jsx';
import Faq from './pages/Faq.jsx';
import CityPage, { CityDirectory } from './pages/CityPage.jsx';
import { I18nProvider } from './i18n.jsx';

function App() {
  
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/website-laten-maken" element={<ContentPage pageKey="websites" after={{ werkgebied: <CityDirectory /> }} />} />
        <Route path="/website-laten-maken/:slug" element={<CityPage />} />
        <Route path="/webdesign-en-branding" element={<ContentPage pageKey="branding" />} />
        <Route path="/maatwerk-software" element={<ContentPage pageKey="software" />} />
        <Route path="/werkwijze" element={<ContentPage pageKey="werkwijze" />} />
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
