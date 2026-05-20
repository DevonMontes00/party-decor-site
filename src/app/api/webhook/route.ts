import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import Stripe from 'stripe';

// =============================================================
// POST /api/webhook
//
// Webhooks are how Stripe tells YOUR server that something happened
// (payment succeeded, failed, refunded, etc). This is important:
// you can't rely on the customer being redirected to your success
// page — they might close the tab, lose internet, etc. The webhook
// is the reliable confirmation.
//
// SECURITY: Stripe signs every webhook payload with a secret.
// We verify that signature here to ensure the request actually
// came from Stripe and wasn't spoofed. This is a critical pattern
// for any webhook integration.
//
// NOTE: We need the raw request body (not parsed JSON) to verify
// the signature. That's why we use request.text() instead of
// request.json().
// =============================================================

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Handle the event types you care about
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log('✅ Payment received:', {
        email: session.customer_email,
        amount: session.amount_total,
        packageId: session.metadata?.packageId,
        isDeposit: session.metadata?.isDeposit,
      });

      // TODO: Phase 3/4 — Update your database:
      // - Mark the booking as 'deposit-paid' or 'confirmed'
      // - Send a confirmation email to the customer
      // - Notify your mom (email, SMS, or Slack)
      break;
    }

    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('❌ Payment failed:', paymentIntent.id);
      // TODO: Optionally notify the customer or log for follow-up
      break;
    }

    default:
      // Stripe sends many event types. It's fine to ignore ones
      // you don't need — just acknowledge receipt.
      console.log(`Unhandled event type: ${event.type}`);
  }

  // ALWAYS return 200 to acknowledge receipt.
  // If you return an error, Stripe will retry the webhook,
  // which can cause duplicate processing.
  return NextResponse.json({ received: true });
}
