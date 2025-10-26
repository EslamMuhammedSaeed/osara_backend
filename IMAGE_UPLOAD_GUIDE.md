# 📸 Image Upload Guide

## Overview

The product creation endpoint now supports **multipart/form-data** with file uploads. This allows you to upload product images directly when creating products.

## Setup

### 1. Install Dependencies

```bash
npm install
```

The following packages are included:

- `multer` - File upload middleware
- `@types/multer` - TypeScript types

### 2. Start the Server

```bash
npm run dev
```

The `uploads/products` directory will be created automatically.

## API Usage

### Create Product with Images

**Endpoint:** `POST /api/products`  
**Auth:** Required (Bearer token)  
**Content-Type:** `multipart/form-data`

### Request Format

```bash
curl --location 'http://localhost:3000/api/products' \
--header 'Authorization: Bearer YOUR_JWT_TOKEN' \
--form 'name="دريس وجدان"' \
--form 'description="دريس يجمع بين الشياكة والراحة"' \
--form 'price="799"' \
--form 'originalPrice="900"' \
--form 'stock="50"' \
--form 'category="Clothing"' \
--form 'subCategory="Dresses"' \
--form 'material="Premium Crepe"' \
--form 'style="Elegant"' \
--form 'fit="Regular"' \
--form 'sizes="[\"L\",\"XL\",\"XXL\"]"' \
--form 'colors="[[\"#000000\",\"Black\"],[\"#FFFFFF\",\"White\"]]"' \
--form 'images=@"/path/to/image1.jpg"' \
--form 'images=@"/path/to/image2.jpg"' \
--form 'images=@"/path/to/image3.jpg"'
```

### Form Fields

| Field           | Type                | Required | Description                                 |
| --------------- | ------------------- | -------- | ------------------------------------------- |
| `name`          | string              | ✅ Yes   | Product name                                |
| `description`   | string              | ❌ No    | Product description                         |
| `price`         | string (number)     | ✅ Yes   | Current price                               |
| `originalPrice` | string (number)     | ✅ Yes   | Original price                              |
| `stock`         | string (number)     | ✅ Yes   | Stock quantity                              |
| `category`      | string              | ❌ No    | Product category (default: "Uncategorized") |
| `subCategory`   | string              | ❌ No    | Product sub-category                        |
| `material`      | string              | ❌ No    | Product material                            |
| `style`         | string              | ❌ No    | Product style                               |
| `fit`           | string              | ❌ No    | Product fit                                 |
| `sizes`         | string (JSON array) | ✅ Yes   | Available sizes as JSON string              |
| `colors`        | string (JSON array) | ✅ Yes   | Available colors as JSON string             |
| `images`        | file(s)             | ✅ Yes   | Image files (1-10 images)                   |

### JSON String Formats

**Sizes:**

```json
["S", "M", "L", "XL"]
```

**Colors (flat array):**

```json
["#FF0000", "#00FF00", "#0000FF"]
```

**Colors (with names):**

```json
[
  ["#000000", "Black"],
  ["#FFFFFF", "White"],
  ["#FF0000", "Red"]
]
```

### Image Requirements

- **Format:** JPEG, JPG, PNG, GIF, WebP
- **Max Size:** 5MB per image
- **Max Count:** 10 images per product
- **Min Count:** 1 image required

### Response

**Success (201 Created):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "دريس وجدان",
    "description": "دريس يجمع بين الشياكة والراحة",
    "price": 799,
    "originalPrice": 900,
    "colors": [
      ["#000000", "Black"],
      ["#FFFFFF", "White"]
    ],
    "sizes": ["L", "XL", "XXL"],
    "images": [
      "/uploads/products/image1-1234567890.jpg",
      "/uploads/products/image2-1234567891.jpg",
      "/uploads/products/image3-1234567892.jpg"
    ],
    "category": "Clothing",
    "stock": 50,
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Product created successfully"
}
```

**Error (400 Bad Request):**

```json
{
  "success": false,
  "error": "At least one image is required"
}
```

## Frontend Integration

### Using JavaScript Fetch API

```javascript
async function createProduct(productData, imageFiles) {
  const formData = new FormData();

  // Add text fields
  formData.append("name", productData.name);
  formData.append("description", productData.description);
  formData.append("price", productData.price.toString());
  formData.append("originalPrice", productData.originalPrice.toString());
  formData.append("stock", productData.stock.toString());
  formData.append("category", productData.category);

  // Add JSON arrays as strings
  formData.append("sizes", JSON.stringify(productData.sizes));
  formData.append("colors", JSON.stringify(productData.colors));

  // Add image files
  imageFiles.forEach((file) => {
    formData.append("images", file);
  });

  const response = await fetch("http://localhost:3000/api/products", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      // Don't set Content-Type - browser will set it with boundary
    },
    body: formData,
  });

  return await response.json();
}
```

### Using React with File Input

```jsx
import { useState } from "react";

function ProductForm() {
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    stock: "",
    category: "",
    sizes: [],
    colors: [],
  });

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("originalPrice", formData.originalPrice);
    data.append("stock", formData.stock);
    data.append("category", formData.category);
    data.append("sizes", JSON.stringify(formData.sizes));
    data.append("colors", JSON.stringify(formData.colors));

    images.forEach((image) => {
      data.append("images", image);
    });

    const response = await fetch("http://localhost:3000/api/products", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: data,
    });

    const result = await response.json();
    console.log(result);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Product Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleImageChange}
      />

      <button type="submit">Create Product</button>
    </form>
  );
}
```

## Accessing Uploaded Images

Images are served as static files:

```
http://localhost:3000/uploads/products/image-1234567890.jpg
```

You can use these URLs directly in your frontend:

```html
<img
  src="http://localhost:3000/uploads/products/image-1234567890.jpg"
  alt="Product"
/>
```

## File Storage

- **Location:** `uploads/products/`
- **Naming:** `originalname-timestamp-random.ext`
- **Example:** `dress-1234567890-123456789.jpg`

## Security Features

✅ **File Type Validation:** Only images allowed (JPEG, PNG, GIF, WebP)  
✅ **File Size Limit:** 5MB per image  
✅ **Count Limit:** Maximum 10 images per product  
✅ **Authentication:** JWT token required  
✅ **Unique Filenames:** Timestamp + random number prevents collisions

## Error Handling

| Error              | Status | Description                    |
| ------------------ | ------ | ------------------------------ |
| No images uploaded | 400    | At least one image is required |
| Invalid file type  | 400    | Only image files allowed       |
| File too large     | 400    | Maximum 5MB per image          |
| Invalid token      | 401    | Authentication required        |
| Invalid form data  | 400    | Validation error with details  |

## Production Considerations

### 1. Use Cloud Storage

For production, consider using cloud storage like AWS S3, Cloudinary, or similar:

```bash
npm install multer-s3 @aws-sdk/client-s3
```

### 2. Image Optimization

Consider adding image processing:

```bash
npm install sharp
```

### 3. CDN

Serve images through a CDN for better performance.

### 4. Cleanup

Implement cleanup for deleted products:

```typescript
import fs from "fs";
import path from "path";

async function deleteProductImages(imagePaths: string[]) {
  for (const imagePath of imagePaths) {
    const fullPath = path.join(__dirname, "../../..", imagePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
}
```

## Testing with Postman

1. **Create new request:** POST `http://localhost:3000/api/products`
2. **Headers:**
   - `Authorization: Bearer YOUR_TOKEN`
3. **Body:**
   - Select `form-data`
   - Add text fields (name, price, etc.)
   - Add files for `images` field (select multiple)
   - For arrays, use: `["L","XL"]` format

## Troubleshooting

### "Only image files are allowed"

- Check file extension is .jpg, .jpeg, .png, .gif, or .webp
- Verify file MIME type is correct

### "At least one image is required"

- Ensure field name is `images` (lowercase, plural)
- Verify files are attached to request

### "File too large"

- Images must be under 5MB each
- Compress images before uploading

### Images not displaying

- Check uploads directory exists
- Verify static file serving is configured
- Check image paths in response

---

**Your image upload system is ready! 🎉**
