import pool from './db';

// Get details for a specific order for a seller (vendor)
export async function getSellerOrderDetails(sellerId: string, orderId: string) {
  const [rows] = await pool.query(
    `SELECT
      o.ID AS order_id,
      o.post_date AS order_date,
      o.post_status AS order_status,
      oi.order_item_id,
      oim_product.meta_value AS product_id,
      p.post_title AS product_title,
      oim_qty.meta_value AS quantity,
      buyer.ID AS buyer_id,
      buyer.user_email AS buyer_email,
      buyer.display_name AS buyer_name,
      billing_email.meta_value AS billing_email,
      billing_phone.meta_value AS billing_phone,
      billing_first_name.meta_value AS billing_first_name,
      billing_last_name.meta_value AS billing_last_name
    FROM wp_posts o
    JOIN wp_woocommerce_order_items oi
      ON oi.order_id = o.ID
    JOIN wp_woocommerce_order_itemmeta oim_product
      ON oim_product.order_item_id = oi.order_item_id
      AND oim_product.meta_key = '_product_id'
    JOIN wp_woocommerce_order_itemmeta oim_qty
      ON oim_qty.order_item_id = oi.order_item_id
      AND oim_qty.meta_key = '_qty'
    JOIN wp_posts p
      ON p.ID = oim_product.meta_value
      AND p.post_author = ?
    LEFT JOIN wp_users buyer
      ON buyer.ID = o.post_author
    LEFT JOIN wp_postmeta billing_email
      ON billing_email.post_id = o.ID AND billing_email.meta_key = '_billing_email'
    LEFT JOIN wp_postmeta billing_phone
      ON billing_phone.post_id = o.ID AND billing_phone.meta_key = '_billing_phone'
    LEFT JOIN wp_postmeta billing_first_name
      ON billing_first_name.post_id = o.ID AND billing_first_name.meta_key = '_billing_first_name'
    LEFT JOIN wp_postmeta billing_last_name
      ON billing_last_name.post_id = o.ID AND billing_last_name.meta_key = '_billing_last_name'
    WHERE o.post_type = 'shop_order'
      AND o.ID = ?
      AND p.post_author = ?`,
    [sellerId, orderId, sellerId]
  );
  return rows as any[];
}
