# Image Troubleshooting Guide

## Founder Image Not Showing

If the founder image isn't displaying, follow these steps:

### Step 1: Verify File Exists

Check that the image file exists at the correct location:

```bash
# Navigate to project directory
cd freelancer-website

# Check if file exists
ls -la public/assets/founder-photo.jpg
# On Windows: dir public\assets\founder-photo.jpg
```

**Expected**: You should see the file listed with its size.

### Step 2: Check File Name and Path

The file must be named exactly: `founder-photo.jpg` (case-sensitive)

**Common mistakes**:
- ❌ `Founder-Photo.jpg` (wrong capitalization)
- ❌ `founder_photo.jpg` (underscore instead of hyphen)
- ❌ `founder-photo.jpeg` (wrong extension)
- ✅ `founder-photo.jpg` (correct)

### Step 3: Verify Image Format

The image should be a valid JPG file:

```bash
# Check file type (Mac/Linux)
file public/assets/founder-photo.jpg

# Should output: JPEG image data
```

If it's not a valid JPG, convert it:
- Use an image editor (Photoshop, GIMP, Preview)
- Or use online converter: https://convertio.co/

### Step 4: Check Image Dimensions

The founder photo should be:
- **Minimum**: 400x400px
- **Recommended**: 800x800px (for retina displays)
- **Aspect ratio**: 1:1 (square)

```bash
# Check dimensions (Mac/Linux with ImageMagick)
identify public/assets/founder-photo.jpg

# Should show dimensions like: 800x800
```

### Step 5: Restart Development Server

After adding or changing images, restart the dev server:

```bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
```

### Step 6: Clear Browser Cache

Hard refresh your browser:
- **Chrome/Edge**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- **Firefox**: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
- **Safari**: Cmd+Option+R (Mac)

### Step 7: Check Browser Console

Open browser developer tools (F12) and check for errors:

1. Open DevTools (F12 or right-click → Inspect)
2. Go to Console tab
3. Look for errors related to images

**Common errors**:

#### Error: "Failed to load resource: 404"
```
GET http://localhost:3000/assets/founder-photo.jpg 404 (Not Found)
```
**Solution**: File doesn't exist or wrong path. Verify file location.

#### Error: "Image optimization error"
```
Error: Unable to optimize image
```
**Solution**: Image file might be corrupted. Try re-saving or converting.

#### Error: "Invalid src prop"
```
Error: Invalid src prop on `next/image`
```
**Solution**: Check the image URL in `src/app/page.tsx`

### Step 8: Verify Image Data in page.tsx

Check that the founder photo data is correct:

<function_calls>
<invoke name="readFile">
<parameter name="explanation">Reading page.tsx to show the user where to check the founder photo configuration