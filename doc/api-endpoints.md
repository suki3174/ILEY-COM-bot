# API Endpoints Documentation

---

## 1. Get All Products for a Vendor

**URL:** `/api/users/[userId]/products`

**Method:** GET

**Description:**
Returns all published products for a given vendor (userId).

**URL Params:**
- `userId` (string, required): The vendor's user ID.

**Response Example:**
```json
[
  {
    "ID": 123,
    "post_title": "Product Name",
    "post_content": "Description...",
    "post_date": "2026-01-01",
    "post_status": "publish"
  },
  ...
]
```

**Errors:**
- 404 if vendor not found or has no products.

---

## 2. Get Product Details for a Vendor

**URL:** `/api/users/[userId]/products/[productId]`

**Method:** GET

**Description:**
Returns details for a specific product owned by the vendor.

**URL Params:**
- `userId` (string, required): The vendor's user ID.
- `productId` (string, required): The product's ID.

**Response Example:**
```json
{
  "ID": 123,
  "title": "Product Name",
  "content": "Description...",
  "status": "publish",
  "date": "2026-01-01",
  ...
}
```

**Errors:**
- 404 if product not found for this vendor.

---

## 3. Get Product Full Details

**URL:** `/api/users/[userId]/products/[productId]/details`

**Method:** GET

**Description:**
Returns full details (including meta, category, etc.) for a specific product.

**URL Params:**
- `userId` (string, required): The vendor's user ID.
- `productId` (string, required): The product's ID.

**Response Example:**
```json
{
  "ID": 123,
  "title": "Product Name",
  "content": "Description...",
  "status": "publish",
  "date": "2026-01-01",
  "price": "100.00",
  "category": "Shoes",
  ...
}
```

**Errors:**
- 404 if product not found for this vendor.

---

## 4. Get Product Image

**URL:** `/api/users/[userId]/products/[productId]/image`

**Method:** GET

**Description:**
Returns the image URL for a specific product.

**URL Params:**
- `userId` (string, required): The vendor's user ID.
- `productId` (string, required): The product's ID.

**Response Example:**
```json
{
  "image": "https://example.com/wp-content/uploads/2026/01/image.jpg"
}
```

**Errors:**
- 404 if product or image not found for this vendor.

---


---

## 5. Get Vendor Wallet Info

**URL:** `/api/users/[userId]/wallet`

**Method:** GET

**Description:**
Returns wallet info for a vendor.

**URL Params:**
- `userId` (string, required): The vendor's user ID.

**Response Example:**
```json
{
  "balance": "1000.00",
  "last_transaction": {
    "credit": "100.00",
    "debit": "0.00",
    "reference": "order",
    ...
  }
}
```

**Errors:**
- 404 if vendor or wallet info not found.

---

## 6. Get Seller Orders

**URL:** `/api/users/[userId]/orders`

**Method:** GET

**Description:**
Returns all orders that include products sold by the vendor (userId).

**URL Params:**
- `userId` (string, required): The vendor's user ID.

**Response Example:**
```json
[
  {
    "order_id": 191282,
    "order_date": "2025-11-20 09:55:04",
    "order_status": "wc-completed"
  },
  ...
]
```

**Errors:**
- 404 if no orders found for this vendor.

---

## 7. Get Seller Order Details

**URL:** `/api/users/[userId]/orders/[orderId]`

**Method:** GET

**Description:**
Returns details for a specific order, showing only the seller's products in that order, with quantity and buyer info.

**URL Params:**
- `userId` (string, required): The vendor's user ID.
- `orderId` (string, required): The order's ID.

**Response Example:**
```json
{
  "order_id": 191282,
  "order_date": "2025-11-20 09:55:04",
  "order_status": "wc-completed",
  "buyer_id": 1,
  "buyer_email": "ileycomshop@gmail.com",
  "buyer_name": "ILEYCOM",
  "billing_email": "manebghs@gmail.com",
  "billing_phone": "58553742",
  "billing_first_name": "Manel",
  "billing_last_name": "Shabou",
  "products": [
    {
      "product_id": "69264",
      "product_title": "Tableau décoratif beige avec cadre noir \"Hob\" - Brodé à la main (60x80 cm)",
      "quantity": "1"
    }
    // ... more products for this seller in this order
  ]
}
```

**Errors:**
- 404 if order not found or no products for this seller in the order.
