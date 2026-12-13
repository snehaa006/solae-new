/**
 * Ghalia's portrait. Drop it in as src/assets/photos/ghalia.webp (or .jpg /
 * .png) and it shows wherever she appears; until then each place uses a
 * still life in its stead.
 */
export const GHALIA_PORTRAIT: string | undefined = Object.values(
  import.meta.glob<string>('/src/assets/photos/ghalia.{webp,jpg,jpeg,png}', { eager: true, import: 'default' }),
)[0]
