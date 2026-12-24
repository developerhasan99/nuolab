// Each product needs a transparent picture at src/assets/art/<id>.webp. `color` is the background behind it.
// Layout in Products.astro follows this order: wide, two side by side, wide.
export const products = [
  {
    id: 'uddokta',
    name: 'Uddokta Commerce',
    body: 'Your own online store, orders, bKash and Nagad payments and courier booking in one place.',
    color: '#5b74ff',
    alt: 'Uddokta Commerce dashboard on a laptop, with a product page on a phone',
    link: { href: 'https://uddokta.co/en/', label: 'Visit uddokta.co' },
  },
  {
    id: 'parcel',
    name: 'Parcel',
    body: 'Follow orders, deliveries and support tickets from all your Shopify stores.',
    color: '#e6e8ef',
    alt: 'Parcel order list on a laptop, showing sample orders',
  },
  {
    id: 'jutsu-discounts',
    name: 'Jutsu Discounts',
    body: 'Run offers and quantity discounts in your Shopify store.',
    color: '#fde1ec',
    alt: 'Jutsu Discounts app icon',
  },
  {
    id: 'ribbon',
    name: 'Ribbon',
    body: 'Gives shoppers a free gift or free shipping when they spend enough.',
    color: '#dbe1fb',
    alt: 'A shopping cart on a phone with a free gift added, next to a gift box',
  },
];
