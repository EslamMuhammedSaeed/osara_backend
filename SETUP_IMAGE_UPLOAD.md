# 🚀 Quick Setup - Image Upload

## Install New Dependencies

```bash
npm install
```

This will install:

- `multer` - For handling file uploads
- `@types/multer` - TypeScript types

## Start the Server

```bash
npm run dev
```

The `uploads/products/` directory will be created automatically.

## Test the Endpoint

Your exact curl command will now work:

```bash
curl --location 'http://localhost:3000/api/products' \
--header 'Authorization: Bearer YOUR_JWT_TOKEN_HERE' \
--form 'name="دريس وجدان"' \
--form 'description="دريس يجمع بين الشياكة والراحة"' \
--form 'price="799"' \
--form 'originalPrice="900"' \
--form 'stock="50"' \
--form 'sizes="[\"L\",\"XL\"]"' \
--form 'colors="[[\"#000000\",\"Black\"],[\"#FFFFFF\",\"White\"]]"' \
--form 'category="Clothing"' \
--form 'images=@"/path/to/your/image1.jpg"' \
--form 'images=@"/path/to/your/image2.jpg"' \
--form 'images=@"/path/to/your/image3.jpg"'
```

## What Changed

✅ **Added multer middleware** for file uploads  
✅ **New upload endpoint** that handles form-data  
✅ **Automatic image storage** in `uploads/products/`  
✅ **Static file serving** for uploaded images  
✅ **Validation** for image types and sizes  
✅ **Parses JSON strings** from form-data (sizes, colors)

## Access Uploaded Images

Images are accessible at:

```
http://localhost:3000/uploads/products/filename.jpg
```

## Features

- **Max 10 images** per product
- **5MB max size** per image
- **Supported formats:** JPG, PNG, GIF, WebP
- **Unique filenames** to prevent conflicts
- **Type validation** ensures only images are uploaded

## Example Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "دريس وجدان",
    "images": [
      "/uploads/products/image-1234567890-123456789.jpg",
      "/uploads/products/image-1234567891-987654321.jpg"
    ],
    "price": 799,
    ...
  },
  "message": "Product created successfully"
}
```

## Important Notes

1. **Form field name must be `images`** (lowercase, plural)
2. **Arrays must be JSON strings** in form-data:
   - Sizes: `"[\"L\",\"XL\"]"`
   - Colors: `"[[\"#000000\",\"Black\"]]"`
3. **Authentication required** - Include Bearer token
4. **At least 1 image required**

## Frontend Example

```javascript
const formData = new FormData();
formData.append("name", "Product Name");
formData.append("price", "799");
formData.append("originalPrice", "900");
formData.append("stock", "50");
formData.append("sizes", JSON.stringify(["L", "XL"]));
formData.append("colors", JSON.stringify([["#000000", "Black"]]));

// Add multiple images
imageFiles.forEach((file) => {
  formData.append("images", file);
});

fetch("http://localhost:3000/api/products", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
  },
  body: formData,
});
```

**That's it! Your image upload is ready to use! 🎉**

For detailed documentation, see `IMAGE_UPLOAD_GUIDE.md`
