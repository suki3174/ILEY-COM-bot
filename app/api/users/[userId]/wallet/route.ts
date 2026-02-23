// Next.js API route for getting a seller's wallet
import { NextRequest, NextResponse } from 'next/server';
import { getUserWallet } from '@/lib/wallet';

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string }> } | { params: { userId: string } }) {
  try {
    let userId: string;
    if (typeof (context.params as any).then === 'function') {
      const params = await (context.params as Promise<{ userId: string }>);
      userId = params.userId;
    } else {
      userId = (context.params as { userId: string }).userId;
    }
    const wallet = await getUserWallet(userId);
    return NextResponse.json(wallet);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user wallet' }, { status: 500 });
  }
}
