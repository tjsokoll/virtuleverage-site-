// Site photography. All images are AI generated (Figma generate_image, file "Virtuleverage site images")
// and self hosted in public/images/. People shown are not real clients, staff, or VAs.
// Each entry: base name, native width (files: {base}-640.webp, {base}-{w}.webp, {base}-{w}.jpg).
export const PHOTOS = {
  villa: { base: 'home-hero', w: 1024, alt: 'Real estate agent welcoming buyers at the door of a modern home at golden hour' },
  fireplace: { base: 'c2c-phone', w: 1280, alt: 'Agent holding a phone full of new comments on a home listing post' },
  neutral: { base: 'va-desk', w: 1280, alt: 'Virtual assistant on a call at a bright home office desk' },
  poolHouse: { base: 'pool-dusk', w: 1536, alt: 'Modern home with a long pool at dusk' },
  livingWindow: { base: 'tour-filming', w: 1280, alt: 'Agent filming a home tour on a phone gimbal in a bright living room' },
  lounge: { base: 'band-closing', w: 1792, alt: 'Signed purchase agreement, pen, and new house keys on a marble kitchen island' },
  facade: { base: 'band-isa', w: 1792, alt: 'Inside sales agent on a call booking an appointment' },
  marble: { base: 'band-reel', w: 1792, alt: 'Agent recording a social media video in a staged living room' },
  roleTc: { base: 'role-tc', w: 1024, alt: 'Transaction coordinator reviewing a tabbed purchase contract' },
  roleIsa: { base: 'role-isa', w: 1024, alt: 'Inside sales agent on a headset call, taking notes' },
  roleEa: { base: 'role-ea', w: 1024, alt: 'Executive assistant managing a calendar beside listing flyers' },
  roleSocial: { base: 'role-social', w: 1024, alt: 'Social media manager filming a kitchen with a phone and ring light' },
  realtorTour: { base: 'realtor-home-tour', w: 1024, alt: 'Real estate agent outside a modern home, filming a home tour on a phone gimbal' },
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export function photoSrc(key: PhotoKey) {
  const p = PHOTOS[key];
  const b = `/images/${p.base}`;
  return { jpg: `${b}-${p.w}.jpg`, srcset: `${b}-640.webp 640w, ${b}-${p.w}.webp ${p.w}w` };
}
