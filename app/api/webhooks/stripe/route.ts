import { NextResponse } from "next/server";

// TODO: Implement Stripe webhook handler
// 1. Verify the webhook signature using STRIPE_WEBHOOK_SECRET
// 2. Handle these event types:
//    - checkout.session.completed → update user plan in profiles table
//    - invoice.payment_succeeded → extend subscription period
//    - invoice.payment_failed → mark subscription as past_due
//    - customer.subscription.deleted → downgrade user to 'free' plan
// 3. Use Supabase service role client to update the database

export async function POST(request: Request) {
  const sig = request.headers.get("stripe-signature");

  // TODO: Verify webhook signature
  // const event = stripe.webhooks.constructEvent(payload, sig!, process.env.STRIPE_WEBHOOK_SECRET!);

  // TODO: Handle different event types
  // switch (event.type) {
  //   case "checkout.session.completed":
  //     // Update user's plan in profiles table
  //     break;
  //   case "invoice.payment_succeeded":
  //     // Extend subscription
  //     break;
  //   case "invoice.payment_failed":
  //     // Mark as past_due
  //     break;
  //   case "customer.subscription.deleted":
  //     // Downgrade to free
  //     break;
  // }

  // Verify that the event came from Stripe
  if (!sig) {
    return NextResponse.json({ error: "No signature provided" }, { status: 400 });
  }

  return NextResponse.json({ received: true });
}
