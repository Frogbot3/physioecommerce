export type Product = {
  id: string; slug: string; name: string; category: string; price: number; availability: 'In stock' | 'Available to order';
  image: string; images: string[]; description: string; specs: string[]; featured?: boolean;
};

export const categories = [
  'Physiotherapy Equipment', 'Rehabilitation Equipment', 'Exercise & Resistance Bands', 'Massage & Therapy Tools',
  'Orthopaedic Supports', 'Balance & Stability Equipment', 'Mobility Aids', 'Home Rehabilitation Products',
];

// Demo catalogue: replace these records and image paths with the live product feed.
export const products: Product[] = [
  { id:'p1', slug:'portable-treatment-table', name:'Portable Treatment Table', category:'Physiotherapy Equipment', price:18900, availability:'In stock', image:'/images/treatment-table.png', images:['/images/treatment-table.png','/images/treatment-table-detail.png'], description:'A foldable treatment table for clinics and mobile practice, with a padded surface and carry case.', specs:['Foldable frame','Padded table surface','Carry case included'], featured:true },
  { id:'p2', slug:'textured-foam-roller', name:'Textured Foam Roller', category:'Massage & Therapy Tools', price:1490, availability:'In stock', image:'/images/foam-roller.png', images:['/images/foam-roller.png','/images/foam-roller-detail.png'], description:'Textured foam roller for guided mobility and exercise routines.', specs:['Textured outer surface','Lightweight construction','Easy-clean finish'], featured:true },
  { id:'p3', slug:'resistance-band-set', name:'Resistance Band Set', category:'Exercise & Resistance Bands', price:1190, availability:'In stock', image:'/images/resistance-bands.png', images:['/images/resistance-bands.png','/images/resistance-bands-detail.png'], description:'A versatile set of loop bands for exercise and rehabilitation programmes.', specs:['Multiple resistance levels','Compact loop design','Storage pouch included'], featured:true },
  { id:'p4', slug:'balance-cushion', name:'Balance Cushion', category:'Balance & Stability Equipment', price:1690, availability:'In stock', image:'/images/balance-cushion.png', images:['/images/balance-cushion.png','/images/balance-cushion-detail.png'], description:'Inflatable textured cushion for balance and stability exercises.', specs:['Textured top surface','Inflatable design','Includes hand pump'], featured:true },
  { id:'p5', slug:'therapy-exercise-ball', name:'Therapy Exercise Ball', category:'Rehabilitation Equipment', price:2190, availability:'Available to order', image:'/images/exercise-ball.png', images:['/images/exercise-ball.png','/images/exercise-ball-detail.png'], description:'Exercise ball suitable for a range of guided movement and fitness activities.', specs:['Anti-burst construction','Includes inflation pump','Available in multiple sizes'] },
  { id:'p6', slug:'ankle-support-brace', name:'Adjustable Ankle Support', category:'Orthopaedic Supports', price:890, availability:'In stock', image:'/images/ankle-support.png', images:['/images/ankle-support.png','/images/ankle-support-detail.png'], description:'Adjustable wrap support designed to provide a secure, comfortable fit.', specs:['Adjustable wrap closure','Breathable fabric','One size fits most'] },
  { id:'p7', slug:'walking-cane-adjustable', name:'Adjustable Walking Cane', category:'Mobility Aids', price:1290, availability:'Available to order', image:'/images/walking-cane.png', images:['/images/walking-cane.png','/images/walking-cane-detail.png'], description:'Lightweight height-adjustable walking cane with a comfortable handle.', specs:['Height adjustable','Non-slip rubber tip','Lightweight frame'] },
  { id:'p8', slug:'hot-cold-therapy-pack', name:'Reusable Therapy Pack', category:'Home Rehabilitation Products', price:690, availability:'In stock', image:'/images/therapy-pack.png', images:['/images/therapy-pack.png','/images/therapy-pack-detail.png'], description:'Reusable hot and cold pack for home use. Follow the included product instructions.', specs:['Reusable design','Flexible outer cover','For hot or cold use'] },
];

export const money = (price: number) => `₹${price.toLocaleString('en-IN')}`;
export const whatsappLink = (message: string) => `https://wa.me/918111812080?text=${encodeURIComponent(message)}`;
