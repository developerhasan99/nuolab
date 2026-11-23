/** Prefix a root-relative path with the deploy base (e.g. /nuolab on GitHub Pages). */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
