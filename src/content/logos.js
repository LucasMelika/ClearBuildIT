import asnMark from '../assets/asn-beeldmerk.png';
import raffaLogo from '../assets/clients/raffa.png';
import yougoLogo from '../assets/clients/yougo24.png';
import aehLogo from '../assets/clients/aeh.png';
import veluwsekantLogo from '../assets/clients/veluwsekant.png';

// Real client logos, shared by the work page, logo walls and visuals.
export const LOGOS = [
  { key: 'autosleutelsnel', name: 'Autosleutel Snel', src: asnMark, word: 'AUTOSLEUTEL SNEL' },
  { key: 'raffa', name: 'Raffa Personal Training', src: raffaLogo },
  { key: 'yougo24', name: 'YouGo24', src: yougoLogo },
  { key: 'oduree', name: 'Oduree' },
  { key: 'aeh', name: 'Auto Elektronica Haaglanden', src: aehLogo },
  { key: 'veluwsekant', name: 'Garage Veluwsekant', src: veluwsekantLogo },
];
export const logoFor = (key) => LOGOS.find((l) => l.key === key || (key === 'autosleutelsnel-be' && l.key === 'autosleutelsnel'));
