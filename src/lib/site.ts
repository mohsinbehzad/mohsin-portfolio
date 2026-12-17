// Vercel sets this automatically. Set SITE_URL if you add a custom domain elsewhere.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000");
