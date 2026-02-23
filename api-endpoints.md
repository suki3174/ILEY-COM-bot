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
