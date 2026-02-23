# Database Tables Reference

---

### 1. **wp_users**
- **ID**: Primary key for users (vendors, customers, admins, etc.)

### 2. **wp_usermeta**
- **user_id**: References wp_users.ID
- **meta_key**: e.g., 'wp_capabilities'
- **meta_value**: Contains serialized roles (e.g., includes 'wcfm_vendor' for vendors)

**Relation:**  
To check if a user is a vendor:  
`JOIN wp_usermeta ON wp_users.ID = wp_usermeta.user_id WHERE meta_key = 'wp_capabilities' AND meta_value LIKE '%wcfm_vendor%'`

---

### 3. **wp_posts**
- **ID**: Primary key for posts/products
- **post_author**: References wp_users.ID (the vendor)
- **post_type**: 'product' for WooCommerce products
- **post_status**: 'publish' for active products

**Relation:**  
Products for a vendor:  
`SELECT * FROM wp_posts WHERE post_author = [vendor_id] AND post_type = 'product'`

---

### 4. **wp_postmeta**
- **post_id**: References wp_posts.ID
- **meta_key/meta_value**: Stores product meta (price, SKU, stock, etc.)

**Relation:**  
Product details/meta:  
`SELECT * FROM wp_postmeta WHERE post_id = [product_id]`

---

### 5. **wp_term_relationships**
- **object_id**: References wp_posts.ID (product)
- **term_taxonomy_id**: References wp_terms.term_id

### 6. **wp_terms**
- **term_id**: Primary key for terms (categories, tags)
- **name**: Category name

**Relation:**  
Product categories:  
`JOIN wp_term_relationships ON wp_posts.ID = wp_term_relationships.object_id JOIN wp_terms ON wp_term_relationships.term_taxonomy_id = wp_terms.term_id`

---

### 7. **wp_wcfm_marketplace_vendor_ledger**
- **ID**: Primary key for wallet/ledger entries
- **vendor_id**: References wp_users.ID (the vendor)
- **credit/debit**: Amounts
- **reference, reference_id, reference_details**: Transaction info

**Relation:**  
Vendor wallet:  
`SELECT * FROM wp_wcfm_marketplace_vendor_ledger WHERE vendor_id = [vendor_id]`

---

### 8. **wp_woocommerce_order_items**
- **order_item_id**: Primary key for order items
- **order_id**: References wp_posts.ID (shop_order)
- **order_item_name**: Product name
- **order_item_type**: 'line_item' for products

### 9. **wp_woocommerce_order_itemmeta**
- **meta_id**: Primary key
- **order_item_id**: References wp_woocommerce_order_items.order_item_id
- **meta_key/meta_value**: e.g., '_product_id', '_qty', etc.

**Relation:**  
Order items for a product:  
`SELECT * FROM wp_woocommerce_order_itemmeta WHERE meta_key = '_product_id' AND meta_value = [product_id]`

---

**Summary of Relations:**
- **Vendor**: wp_users + wp_usermeta (role check)
- **Vendor’s Products**: wp_posts (post_author = vendor)
- **Product Meta**: wp_postmeta (post_id = product)
- **Product Category**: wp_term_relationships + wp_terms
- **Vendor Wallet**: wp_wcfm_marketplace_vendor_ledger (vendor_id = vendor)
- **Order Items**: wp_woocommerce_order_items + wp_woocommerce_order_itemmeta (order_id, product_id, qty)
