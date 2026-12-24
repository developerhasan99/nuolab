// Single place for contact details and links used across the site.
const whatsapp = 'https://wa.me/8801724694718';
// Opens WhatsApp with the first message already typed.
export const wa = (text: string) => `${whatsapp}?text=${encodeURIComponent(text)}`;

export const site = {
  name: 'Nuolab',
  domain: 'nuolab.dev',
  email: 'hello@nuolab.dev',
  whatsapp: wa('Hello Nuolab, I want to talk about a project.'),
  description:
    'Software for businesses that sell online. Use one of our products, or have Nuolab design, build and run your own.',
};
