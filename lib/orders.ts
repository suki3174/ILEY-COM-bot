import pool from './db';

// Get all orders for a seller (vendor)
export async function getSellerOrders(sellerId: string) {
  const [rows] = await pool.query(
    `SELECT DISTINCT
      o.ID AS order_id,
      o.post_date AS order_date,
      o.post_status AS order_status
    FROM wp_posts o
    JOIN wp_woocommerce_order_items oi
      ON oi.order_id = o.ID
    JOIN wp_woocommerce_order_itemmeta oim_product
      ON oim_product.order_item_id = oi.order_item_id
      AND oim_product.meta_key = '_product_id'
    JOIN wp_posts p
      ON p.ID = oim_product.meta_value
      AND p.post_author = ?
    WHERE o.post_type = 'shop_order'
    ORDER BY o.ID DESC`,
    [sellerId]
  );
  return rows as any[];
}
