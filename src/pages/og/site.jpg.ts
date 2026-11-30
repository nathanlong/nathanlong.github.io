// The site's default social card (/og/site.jpg), for every page without
// its own: name, role, and the bare avatar.
import type { APIRoute } from 'astro';
import { SITE_CARD } from '@/consts';
import { renderCardCached } from '@/lib/og';

export const GET: APIRoute = async () => {
  const jpg = await renderCardCached({
    layout: 'profile',
    title: SITE_CARD.name,
    kicker: SITE_CARD.role,
    daypart: 'dawn',
    dark: true,
  });
  return new Response(new Uint8Array(jpg), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
};
