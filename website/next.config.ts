import type { NextConfig } from 'next';
import { register } from './content/register';
import { assertReleasable } from './lib/content/status';

// A production release must not ship missing or unconfirmed content.
if (process.env.CONTENT_GATE === 'enforce' || process.env.VERCEL_ENV === 'production') {
  assertReleasable(register);
}

const config: NextConfig = {
  // 90 is for product screenshots; photographs keep the default.
  images: { qualities: [75, 90] },
  // Stops Next picking up a lockfile above the project.
  turbopack: { root: import.meta.dirname },
};

export default config;
