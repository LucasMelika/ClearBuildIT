// Delivery times as stated across the site; used by the duration bars.
export const DURATION = {
  nl: {
    title: 'Van gesprek tot', titleEm: 'live.',
    lede: 'Hoe lang het duurt hangt af van de omvang van je site. Gemiddeld is dit de doorlooptijd.',
    bars: [
      { label: 'Compacte one-pager', value: '1 tot 2 weken', from: 1, to: 2 },
      { label: 'Bedrijfswebsite met CMS', value: '3 tot 5 weken', from: 3, to: 5 },
      { label: 'Maatwerk', value: '6 weken of meer', from: 6, to: 8 },
    ],
    axis: '8 weken',
  },
  en: {
    title: 'From first call to', titleEm: 'live.',
    lede: 'How long it takes depends on the size of your site. On average:',
    bars: [
      { label: 'Compact one-pager', value: '1 to 2 weeks', from: 1, to: 2 },
      { label: 'Business website with CMS', value: '3 to 5 weeks', from: 3, to: 5 },
      { label: 'Custom work', value: '6 weeks or more', from: 6, to: 8 },
    ],
    axis: '8 weeks',
  },
};
