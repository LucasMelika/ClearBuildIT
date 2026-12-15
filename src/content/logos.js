import asnLogo from '../assets/clients/autosleutelsnel.png';
import raffaLogo from '../assets/clients/raffa.png';
import yougoLogo from '../assets/clients/yougo24.png';
import odureeLogo from '../assets/clients/oduree.png';
import aehLogo from '../assets/clients/aeh.png';
import veluwsekantLogo from '../assets/clients/veluwsekant.png';

// Real client logos, shared by the work page, logo walls and visuals.
export const LOGOS = [
  { key: 'autosleutelsnel', name: 'Autosleutel Snel', src: asnLogo },
  { key: 'raffa', name: 'Raffa Personal Training', src: raffaLogo, tall: true },
  { key: 'yougo24', name: 'YouGo24', src: yougoLogo },
  { key: 'oduree', name: 'Oduree', src: odureeLogo },
  { key: 'aeh', name: 'Auto Elektronica Haaglanden', src: aehLogo },
  { key: 'veluwsekant', name: 'Garage Veluwsekant', src: veluwsekantLogo },
];
export const logoFor = (key) => LOGOS.find((l) => l.key === key || (key === 'autosleutelsnel-be' && l.key === 'autosleutelsnel'));
