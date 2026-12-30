// Security headers for 8gentjr.com. Imported by next.config.mjs and by the test.
// This policy is ENFORCED. connect-src 'self' is the promise of the app in one line: the browser refuses
// to send anything to anybody else, whatever a later change to the code tries.

const csp = [
  "default-src 'self'",
  // Next.js inline bootstrap and JSON-LD need 'unsafe-inline' (no nonce yet).
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  // Pictures of the word cards still come from ARASAAC until they ship with the app.
  "img-src 'self' data: blob: https://static.arasaac.org",
  "media-src 'self' blob: data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

export const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: csp },
  // microphone=(self): VoicePlay and ChladniVisualizer listen through getUserMedia and work the sound
  // out on the device. Browser speech recognition is not used anywhere.
  // Camera and geolocation are not used anywhere in src.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
];
