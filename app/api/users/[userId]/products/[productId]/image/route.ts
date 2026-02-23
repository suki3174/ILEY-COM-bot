// Next.js API route for getting a user's product image
import { NextRequest, NextResponse } from 'next/server';
import { getProductImage, getUserProducts } from '@/lib/products';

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
    const image = await getProductImage(productId);
    return NextResponse.json({ image });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch product image' }, { status: 500 });
  }
}
