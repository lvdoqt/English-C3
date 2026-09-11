// Existing publisher account used by this project. Override at build time if needed.
export const adsenseClient = (import.meta.env.PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-4789233598401236').trim();
export const adsenseEnabled = /^ca-pub-\d{16}$/.test(adsenseClient);
export const defaultAdSlot = (import.meta.env.PUBLIC_ADSENSE_SLOT ?? '').trim();
