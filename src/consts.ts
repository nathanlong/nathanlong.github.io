// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Nathan Long';
export const SITE_DESCRIPTION =
  'A digital-garden/dumpster fire handcrafted by some ordinary web guy';

// Header avatar, shared by SiteAvatar and the hat images built in Header so
// they're always resized identically.
export const AVATAR_HEIGHT_PX = 40;
export const AVATAR_DENSITIES = [1, 2, 3];

// Timezone used to display dates and group posts by year, so the output
// doesn't depend on the timezone of the machine running the build.
export const SITE_TIMEZONE = 'America/New_York';

// What the default social card (src/pages/og/site.jpg.ts) shows, also used
// for its alt text
export const SITE_CARD = {
  name: 'Nathan Long',
  role: 'UI Developer at Viget',
};
