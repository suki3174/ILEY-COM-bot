import pool from './db';

export async function getUserProducts(userId: string) {
	const [rows] = await pool.query(
		`SELECT p.ID, p.post_title, p.post_content, p.post_date, p.post_status
		 FROM wp_posts p
		 WHERE p.post_author = ? AND p.post_type = 'product' AND p.post_status = 'publish'`,
		[userId]
	);
	return rows as any[];
}

export async function getProductById(productId: string) {
	const [productRows] = await pool.query(
		`SELECT p.ID, p.post_title, p.post_content, p.post_status, p.post_date, p.post_author
		 FROM wp_posts p
		 WHERE p.ID = ? AND p.post_type = 'product' AND p.post_status = 'publish'`,
		[productId]
	);
	const product = (productRows as any[])[0];
	if (!product) return null;
	const [metaRows] = await pool.query(
		`SELECT meta_key, meta_value FROM wp_postmeta WHERE post_id = ?`,
		[product.ID]
	);
	const meta: Record<string, any> = {};
	for (const row of metaRows as any[]) {
		meta[row.meta_key] = row.meta_value;
	}
	const [categoryRows] = await pool.query(
		`SELECT t.name AS category_name
		 FROM wp_term_relationships tr
		 JOIN wp_terms t ON t.term_id = tr.term_taxonomy_id
		 WHERE tr.object_id = ?`,
		[product.ID]
	);
	const category = (categoryRows as any[])[0]?.category_name || null;
	function formatDate(date: any): string | null {
		if (!date) return null;
		const d = new Date(date);
		return isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
	}
	return {
		ID: product.ID,
		title: product.post_title,
		content: product.post_content,
		status: product.post_status,
		date: formatDate(product.post_date),
		price: meta._price || null,
		regular_price: meta._regular_price || null,
		sale_price: meta._sale_price || null,
		stock: meta._stock || null,
		attributes: meta._product_attributes || null,
		sku: meta._sku || null,
		image: meta._thumbnail_id || null,
		weight: meta._weight || null,
		width: meta._width || null,
		height: meta._height || null,
		length: meta._length || null,
		color: meta.pa_color || null,
		size: meta.pa_size || null,
		manage_stock: meta._manage_stock || null,
		variations: meta._product_variations || null,
		category,
		author: product.post_author,
	};
}

export async function getAllProducts() {
	const [rows] = await pool.query(
		`SELECT p.ID, p.post_title, p.post_content, p.post_status
		 FROM wp_posts p
		 WHERE p.post_type = 'product' AND p.post_status = 'publish'`
	);
	return rows as any[];
}

export async function getProductImage(productId: string) {
	const [metaRows] = await pool.query(
		`SELECT meta_value FROM wp_postmeta WHERE post_id = ? AND meta_key = '_thumbnail_id'`,
		[productId]
	);
	if (!(metaRows as any[]).length) return null;
	const thumbnailId = (metaRows as any[])[0].meta_value;
	const [imageRows] = await pool.query(
		`SELECT guid FROM wp_posts WHERE ID = ?`,
		[thumbnailId]
	);
	return (imageRows as any[]).length ? (imageRows as any[])[0].guid : null;
}
