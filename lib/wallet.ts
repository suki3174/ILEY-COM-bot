import pool from './db';

export async function getUserWallet(userId: string) {
  // Only return wallet if user is a vendor
  const [vendorRows] = await pool.query(
    `SELECT u.ID
     FROM wp_users u
     JOIN wp_usermeta m ON u.ID = m.user_id
     WHERE m.meta_key = 'wp_capabilities' AND m.meta_value LIKE '%wcfm_vendor%' AND u.ID = ?`,
    [userId]
  );
  if (!(vendorRows as any[]).length) return null;
  const [rows] = await pool.query(
    `SELECT * FROM wp_wcfm_marketplace_vendor_ledger WHERE vendor_id = ? ORDER BY ID DESC LIMIT 1`,
    [userId]
  );
  const result = rows as any[];
  return result[0] || null;
}
