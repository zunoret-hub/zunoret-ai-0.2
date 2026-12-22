import { NextResponse } from 'next/server';
// Placeholder until Shopify OAuth is configured and tokens are stored securely.
export async function GET() {
  return NextResponse.json({ connected: false, reason: process.env.SHOPIFY_API_KEY ? 'OAuth flow not implemented yet' : 'Shopify app credentials are not configured' });
}
