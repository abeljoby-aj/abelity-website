export const dm = 'https://ig.me/m/abelityhq';
export const instagram = 'https://www.instagram.com/abelityhq/';
export const facebook = 'https://www.facebook.com/people/Abelity/61577392272400/';
export const email = 'abelityhq@gmail.com';
const configuredUrl = process.env.SITE_URL;
export const siteUrl = configuredUrl ? new URL(configuredUrl).origin : undefined;
