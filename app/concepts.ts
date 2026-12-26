export const concepts = [
  { id: 'cafe', category: 'Café', name: 'Little Hours', headline: 'Stay for another cup.', detail: 'Coffee, slow mornings and something good from the kitchen.', action: 'On the menu', image: '/cafe.webp', alt: 'Ceramic coffee cup and brunch plate on an olive table', items: ['House espresso', 'Seasonal toast', 'Something sweet'] },
  { id: 'bakery', category: 'Bakery', name: 'Daybreak', headline: 'Good bread takes time.', detail: 'Naturally leavened loaves, baked in small batches.', action: 'The weekly bake', image: '/bakery.webp', alt: 'Flour-dusted sourdough loaves on rust-colored linen', items: ['Country loaf', 'Seeded rye', 'Cardamom buns'] },
  { id: 'retail', category: 'Retail', name: 'FORM / FIELD', headline: 'An everyday uniform.', detail: 'Considered layers for wherever the day takes you.', action: 'Explore the edit', image: '/retail.webp', alt: 'Sculptural cream jacket on a hanger against a slate wall', items: ['Outerwear', 'Basics', 'Accessories'] },
  { id: 'salon', category: 'Salon', name: 'Soft Shape', headline: 'Come as you are.', detail: 'A quiet little studio for hair that feels like you.', action: 'Find your service', image: '/salon.webp', alt: 'Burgundy salon chair beside a lilac wall', items: ['Cut & finish', 'Colour', 'Consultation'] },
  { id: 'services', category: 'Professional services', name: 'Clear Desk', headline: 'Make room for the work you love.', detail: 'Practical bookkeeping for people building something of their own.', action: 'How we help', image: '', alt: '', items: ['Monthly bookkeeping', 'Set-up and clean-up', 'A clearer picture'] },
] as const;

export const services = [
  ['Custom business websites', 'Give people one place to see what you do, why it matters and how to reach you.', '▣'],
  ['Landing pages', 'Give a launch, offer or event a page with one clear next step.', '↗'],
  ['E-commerce websites', 'Let people browse and buy even after you’ve closed for the day.', '▦'],
  ['Website redesigns', 'Bring an old website up to speed with the business you run today.', '↻'],
  ['Interactive experiences', 'Help people understand what you offer by letting them try it.', '✳'],
  ['Responsive development', 'Make your website comfortable to use on phones, tablets and large screens.', '◫'],
  ['Performance optimization', 'Make your pages load quicker so visitors can get straight to what they came for.', 'ϟ'],
] as const;

export const process = [
  ['Tell me about your business', 'We start with a conversation about your work, your customers and what you want the website to do.', '✉'],
  ['Find the right direction', 'We decide what should go on the site and how it should feel to the people using it.', '✷'],
  ['Design your website', 'I turn that direction into pages you can see and respond to.', '▧'],
  ['Build and refine', 'I build the site, check how it works across screens and refine it with your feedback.', '⌘'],
  ['Launch and go online', 'We get the site live and make sure customers know where to find you.', '↗'],
] as const;

export const projects = [
  { concept: concepts[0], image: '/work-cafe.webp', note: 'A café homepage built around the questions people ask before they visit.', direction: 'An oversized coffee image and a short menu put the café’s personality and what’s on the table in the first view. On phones, the menu stays close to the headline so someone planning a quick stop can get to it without scrolling through the photography.' },
  { concept: concepts[2], image: '/work-retail.webp', note: 'An editorial shopfront that gives a small clothing collection room to breathe.', direction: 'A lookbook-style opening gives the lead piece space, then a short collection index helps people find a category. On phones, the lead image comes first and the collection index stays within the same preview.' },
] as const;
