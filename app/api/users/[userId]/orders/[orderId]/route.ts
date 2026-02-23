// Next.js API route for getting a seller's order details
import { NextRequest, NextResponse } from 'next/server';
import { getSellerOrderDetails } from '@/lib/orders-details';

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string, orderId: string }> }) {
  try {
    const params = await context.params;
    const { userId, orderId } = params;
    const rows = await getSellerOrderDetails(userId, orderId);
    if (!rows.length) {
      return NextResponse.json({ error: 'Order not found or no products for this seller' }, { status: 404 });
    }
    const {
      order_id,
      order_date,
      order_status,
      buyer_id,
      buyer_email,
      buyer_name,
      billing_email,
      billing_phone,
      billing_first_name,
      billing_last_name
    } = rows[0];
    const products = rows.map(r => ({
      product_id: r.product_id,
      product_title: r.product_title,
      quantity: r.quantity
    }));
    return NextResponse.json({
      order_id,
      order_date,
      order_status,
      buyer_id,
      buyer_email,
      buyer_name,
      billing_email,
      billing_phone,
      billing_first_name,
      billing_last_name,
      products
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch order details' }, { status: 500 });
  }
}
