// Next.js API route for getting a user's products
import { NextRequest, NextResponse } from 'next/server';
import { getUserProducts } from '@/lib/products';

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string }> }) {
  try {
    const params = await context.params;
    console.log('params:', params);
    const { userId } = params;
    const products = await getUserProducts(userId);
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user products' }, { status: 500 });
  }
}
