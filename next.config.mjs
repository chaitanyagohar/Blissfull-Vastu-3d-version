import './lib/config.mjs';
/** @type {import('next').NextConfig} */
const dev = process.env.NODE_ENV !== 'production';
const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(self), gyroscope=(self), magnetometer=(self)' },
  ...(dev ? [] : [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }])
];
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/webp'], localPatterns: [{ pathname: '/media/**', search: '' }, { pathname: '/images/**', search: '' }] },
  async headers() { return [{ source: '/(.*)', headers: security }]; }
};
export default config;
