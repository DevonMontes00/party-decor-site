import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { PACKAGES, DEPOSIT_PERCENTAGE } from '@/lib/data';
import type { CheckoutRequest } from '@/types';

// =============================================================
// POST /api/checkout
//
// This is a Route Handler — Next.js's replacement for API routes.
// The file name (route.ts) and the exported function name (POST)
// tell Next.js this handles POST requests at /api/checkout.
//
// FLOW:
// 1. Frontend sends { packageId, customerEmail, amount, isDeposit }
// 2. We validate the request server-side (NEVER trust the client)
// 3. We create a Stripe Checkout Session
// 4. We return the session URL
// 5. Frontend redirects the customer to Stripe
//
// Why validate server-side? A malicious user could modify the
// frontend JavaScript to send amount: 1 (one cent). By looking
// up the real price from your data, you prevent that.
// =============================================================

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequest = await request.json();

    // Look up the real package to get the real price
    const pkg = PACKAGES.find((p) => p.id === body.packageId);
    if (!pkg) {
      return NextResponse.json(
        { error: 'Invalid package selected' },
        { status: 400 }
      );
    }

    // Calculate the amount server-side — don't trust the client's number
    const amount = body.isDeposit
      ? Math.round(pkg.startingPrice * DEPOSIT_PERCENTAGE)
      : pkg.startingPrice;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: body.customerEmail,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${pkg.name} Package${body.isDeposit ? ' — Deposit' : ''}`,
              description: pkg.shortDescription,
            },
            unit_amount: amount, // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      // Where Stripe sends the customer after success or cancel
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/book`,
      // Attach metadata so you can identify this payment later
      // (e.g., in the webhook or your admin dashboard)
      metadata: {
        packageId: pkg.id,
        isDeposit: body.isDeposit ? 'true' : 'false',
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
