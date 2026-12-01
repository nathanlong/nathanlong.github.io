// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Nathan Long';
export const SITE_DESCRIPTION =
  'A digital-garden/dumpster fire handcrafted by some ordinary web guy';

// The avatar canvas: avatar-base.png and every media/hat--*.png share it, so
// hats line up with no positioning (hats.ts checks the sizes). It leaves
// room around the face for hats to stick out. Layout only counts the frame,
// the face's box; the rest of the canvas spills past it (header avatar,
// social cards). Growing the canvas evenly and moving the frame to match
// keeps the face the same size and place everywhere.
export const AVATAR_CANVAS = { width: 1500, height: 2200 };
export const AVATAR_FRAME = { x: 50, y: 150, width: 1400, height: 1900 };

// Header avatar, shared by SiteAvatar and the hat images built in Header so
// they're always resized identically. AVATAR_HEIGHT_PX is the frame's
// height on screen (2.5rem); images are built at the whole canvas's height.
export const AVATAR_HEIGHT_PX = 40;
export const AVATAR_CANVAS_HEIGHT_PX = Math.round(
  (AVATAR_HEIGHT_PX * AVATAR_CANVAS.height) / AVATAR_FRAME.height,
);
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
