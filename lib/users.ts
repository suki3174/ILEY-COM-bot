import pool from './db';

function normalizePhone(phone: string | null): string | null {
  if (!phone) return null;
  let normalized = phone.replace(/[^\d+]/g, '');
  if (normalized.startsWith('00216')) normalized = '+216' + normalized.slice(5);
  else if (normalized.startsWith('216')) normalized = '+216' + normalized.slice(3);
  else if (normalized.startsWith('0') && normalized.length === 9) normalized = '+216' + normalized.slice(1);
  if (normalized.startsWith('00221')) normalized = '+221' + normalized.slice(5);
  else if (normalized.startsWith('221')) normalized = '+221' + normalized.slice(3);
  normalized = normalized.replace(/(\+221)0+/, '$1');
  return normalized;
}

function isSenegalesePhone(phone: string | null): boolean {
  if (!phone) return false;
  const match = phone.match(/^\+221(\d{9})$/);
  return !!match;
}

export async function getUsers() {
  const [rows] = await pool.query(`
    SELECT u.ID, u.user_nicename, u.user_url, u.user_registered, u.user_status, u.display_name,
      COALESCE(bp.meta_value, wp.meta_value) AS phone,
      'wcfm_vendor' AS role
    FROM wp_users u
    JOIN wp_usermeta m ON u.ID = m.user_id
    LEFT JOIN wp_usermeta bp ON u.ID = bp.user_id AND bp.meta_key = 'billing_phone'
    LEFT JOIN wp_usermeta wp ON u.ID = wp.user_id AND wp.meta_key = 'wcfm_phone'
    WHERE m.meta_key = 'wp_capabilities'
      AND m.meta_value LIKE '%wcfm_vendor%'
  `);
  return (rows as any[])
    .map((row: any) => ({
      ...row,
      phone: normalizePhone(row.phone),
    }))
    .filter((row: any) => isSenegalesePhone(row.phone));
}
