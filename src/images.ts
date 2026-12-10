/*
 * Where a stored photo URL points, and at what size.
 *
 * The demo roster's photos are the app's own files: public/demo-dogs/NN.webp,
 * stored in the database as the path /demo-dogs/NN.webp. The app may be built
 * to live under a base path ('/facewoof/'), so that path is resolved against
 * BASE_URL at render time rather than stored with it.
 *
 * Each demo photo also ships as squares (NN-144, NN-192, NN-224: twice the
 * 72, 96 and 112 px the avatars are shown at), so an avatar circle does not
 * download the 500x400 carousel photo. An avatar asks for the smallest square
 * that covers twice its CSS size, which is what a retina screen paints.
 *
 * Anything else comes back untouched. Cloudinary could do the same with a
 * transformation segment, but an account can be set to refuse transformations
 * it has not been told about, and a refused avatar is a broken image; an
 * uploaded photo is left as its owner's account serves it.
 */
const DEMO_PHOTO = /^\/demo-dogs\/(\d{2})\.webp$/;
const SQUARES = [144, 192, 224] as const;

const base = () => import.meta.env.BASE_URL.replace(/\/$/, "");

/* A stored photo URL as an <img> src. */
export function photoUrl(url: string): string;
export function photoUrl(url: string | null | undefined): string | undefined;
export function photoUrl(url: string | null | undefined) {
  if (!url) return undefined;
  return DEMO_PHOTO.test(url) ? `${base()}${url}` : url;
}

/* A stored photo URL as the src of an avatar shown at `cssPixels`. */
export function avatarUrl(
  url: string | null | undefined,
  cssPixels: number,
): string | undefined {
  if (!url) return undefined;
  const match = DEMO_PHOTO.exec(url);
  if (!match) return url;
  const wanted = Math.round(cssPixels * 2);
  const side = SQUARES.find((s) => s >= wanted) ?? SQUARES[SQUARES.length - 1];
  return `${base()}/demo-dogs/${match[1]}-${side}.webp`;
}
