import Stripe from 'stripe';

// =============================================================
// Stripe server-side client.
//
// This file should ONLY be imported in server-side code (API routes,
// server components). The secret key must never reach the browser.
//
// We use a singleton pattern here: the Stripe instance is created
// once when this module is first imported, then reused. This avoids
// creating a new connection on every API request.
// =============================================================

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error(
    'STRIPE_SECRET_KEY is not set. Copy .env.example to .env.local and add your Stripe test key.'
  );
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
  typescript: true,
});
