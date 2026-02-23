// Next.js API route for getting a seller's orders
import { NextRequest, NextResponse } from 'next/server';
import { getSellerOrders } from '@/lib/orders';

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string }> }) {
  try {
    const params = await context.params;
    const { userId } = params;
    const orders = await getSellerOrders(userId);
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}
