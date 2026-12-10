// PLACEHOLDER_PHOTOS: free Unsplash images (Unsplash License), hotlinked from images.unsplash.com.
// Swap for real listing photos from Virtuleverage clients when available. No people in any image.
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
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export function photoUrl(key: PhotoKey, w: number, h?: number) {
  const p = PHOTOS[key];
  const crop = h ? `&h=${h}&fit=crop` : '';
  return `https://images.unsplash.com/photo-${p.id}?auto=format&q=72&w=${w}${crop}`;
}
