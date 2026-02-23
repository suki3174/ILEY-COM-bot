// Next.js API route for getting a user's product details

import { NextRequest, NextResponse } from 'next/server';
import { getProductById } from '@/lib/products';
import { getUserProducts } from '@/lib/products';

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string, productId: string }> }) {
  try {
    const params = await context.params;
    const { userId, productId } = params;
    // Ensure the product belongs to the vendor
    const products = await getUserProducts(userId);
    const product = products.find((p: any) => String(p.ID) === String(productId));
    if (!product) {
      return NextResponse.json({ error: 'Product not found for this vendor' }, { status: 404 });
    }
    // Fetch full details
    const details = await getProductById(productId);
    if (!details) {
      return NextResponse.json({ error: 'Product details not found' }, { status: 404 });
    }
    return NextResponse.json(details);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch product details' }, { status: 500 });
  }
}
