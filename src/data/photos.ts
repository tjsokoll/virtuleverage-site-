// PLACEHOLDER_PHOTOS: free Unsplash images (Unsplash License), hotlinked from images.unsplash.com.
// Swap for real listing photos from Virtuleverage clients when available. Interiors and exteriors show no people.
export const PHOTOS = {
  villa: { id: '1613977257592-4871e5fcd7c4', alt: 'Modern white villa with a pool at dusk', credit: 'John Fornander' },
  poolHouse: { id: '1512917774080-9991f1c4c750', alt: 'Modern home beside a pool under a clear sky', credit: 'Frames For Your Heart' },
  facade: { id: '1580587771525-78b9dba3b914', alt: 'White modern house under a blue sky', credit: 'Ярослав Алексеенко' },
  fireplace: { id: '1600210491892-03d54c0aaf87', alt: 'Bright living room with a white chair by a fireplace', credit: 'Collov Home Design' },
  livingWindow: { id: '1583847268964-b28dc8f51f92', alt: 'Living room with a large window', credit: 'Minh Pham' },
  marble: { id: '1598928506311-c55ded91a20c', alt: 'Living room with a marble fireplace and white sofas', credit: 'Lotus Design N Print' },
  neutral: { id: '1618221195710-dd6b41faaea6', alt: 'Neutral white and wood living room', credit: 'Spacejoy' },
  lounge: { id: '1560448204-e02f11c3d0e2', alt: 'Beige sofa and armchair in a calm room', credit: 'Francesca Tosolini' },
  chaise: { id: '1564078516393-cf04bd966897', alt: 'Gray chaise beside a tall window', credit: 'Roberto Nickson' },
  // Role cards: images of the work itself. People shown are stock models, never presented as clients or staff.
  roleTc: { id: '1450101499163-c8848c66ca85', alt: 'Hand signing paperwork at a desk', credit: 'Scott Graham' },
  roleIsa: { id: '1553775282-20af80779df7', alt: 'Headset resting beside a laptop', credit: 'Petr Macháček' },
  roleEa: { id: '1683921055230-c3ba01e70131', alt: 'Tidy desk with a laptop and a notepad', credit: 'Fiona Murray-deGraaff' },
  roleSocial: { id: '1774291757950-c2cb55f3fdb8', alt: 'Smartphone mounted on a gimbal for filming', credit: 'Gavin Phillips' },
  // C2C hero (TJ request 2026-12-10). Stock model, not presented as a client.
  realtorTour: { id: '1782332315734-5b3dee9e3e16', alt: 'Real estate agent holding a folder outside a modern house, ready for a home tour', credit: 'Fotografías inmobiliarias', crop: 'faces,center' },
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export function photoUrl(key: PhotoKey, w: number, h?: number) {
  const p = PHOTOS[key];
  const focus = 'crop' in p ? `&crop=${p.crop}` : '';
  const crop = h ? `&h=${h}&fit=crop${focus}` : '';
  return `https://images.unsplash.com/photo-${p.id}?auto=format&q=72&w=${w}${crop}`;
}
