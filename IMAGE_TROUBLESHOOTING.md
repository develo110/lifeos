# Image Troubleshooting Guide

## Founder Image Not Showing

If the founder image isn't displaying on the About section, follow these troubleshooting steps:

### Step 1: Verify File Exists

Check that the image file exists at the correct location:

```bash
# Navigate to project directory
cd freelancer-website

# Check if file exists (Mac/Linux)
ls -la public/assets/founder-photo.jpg

# Check if file exists (Windows)
dir public\assets\founder-photo.jpg
```

**Expected**: You should see the file listed with its size.

**If file doesn't exist**: Add your founder photo to `public/assets/founder-photo.jpg`

### Step 2: Check File Name and Path

The file must be named exactly: `founder-photo.jpg` (case-sensitive on Linux/Mac)

**Common mistakes**:
- ❌ `Founder-Photo.jpg` (wrong capitalization)
- ❌ `founder_photo.jpg` (underscore instead of hyphen)
- ❌ `founder-photo.jpeg` (wrong extension - use .jpg)
- ❌ `founder-photo.png` (wrong format)
- ✅ `founder-photo.jpg` (correct)

**Fix**: Rename your file to exactly `founder-photo.jpg`

### Step 3: Verify Image Format and Quality

The image should be a valid JPG file:

**Check file type** (Mac/Linux):
```bash
file public/assets/founder-photo.jpg
# Should output: JPEG image data
```

**Check file type** (Windows):
- Right-click file → Properties → Type should be "JPG File"

**If wrong format**, convert it:
- Use image editor (Photoshop, GIMP, Paint)
- Or online converter: https://convertio.co/
- Save as JPG with quality 85-90%

### Step 4: Check Image Dimensions

The founder photo should be:
- **Minimum**: 400x400px
- **Recommended**: 800x800px (for retina displays)
- **Maximum**: 2000x2000px
- **Aspect ratio**: 1:1 (square)

**Check dimensions**:
- Right-click image → Properties → Details tab (Windows)
- Get Info on image file (Mac)
- Or use online tool: https://www.imgonline.com.ua/eng/get-info-about-image.php

**If wrong dimensions**:
1. Crop to square (1:1 aspect ratio)
2. Resize to 800x800px
3. Save as JPG

### Step 5: Check File Size

The image should be:
- **Maximum**: 500KB
- **Recommended**: 100-200KB

**If too large**, compress it:
- Use TinyJPG: https://tinyjpg.com/
- Or Squoosh: https://squoosh.app/
- Target: 100-200KB file size

### Step 6: Verify Image Path in Code

Open `src/app/page.tsx` and find the `aboutData` section:

```typescript
const aboutData: AboutSection = {
  founderName: 'Sarah Johnson',
  founderPhoto: {
    url: '/assets/founder-photo.jpg',  // ← Check this path
    alt: 'Sarah Johnson, Founder and Lead Developer',
    width: 400,
    height: 400,
    format: 'jpg',
  },
  // ... rest of data
};
```

**Verify**:
- ✅ Path starts with `/assets/` (not `./assets/` or `assets/`)
- ✅ File name matches exactly
- ✅ Extension is `.jpg`

### Step 7: Restart Development Server

After adding or changing images, restart the dev server:

```bash
# Stop the server (Ctrl+C in terminal)

# Clear Next.js cache
rm -rf .next
# On Windows: rmdir /s .next

# Restart server
npm run dev
```

### Step 8: Clear Browser Cache

Hard refresh your browser to clear cached images:

**Chrome/Edge/Firefox (Windows)**:
- Press `Ctrl + Shift + R`
- Or `Ctrl + F5`

**Chrome/Edge/Firefox (Mac)**:
- Press `Cmd + Shift + R`

**Safari (Mac)**:
- Press `Cmd + Option + R`

**Or clear cache manually**:
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"

### Step 9: Check Browser Console for Errors

Open browser developer tools and check for errors:

1. Press `F12` or right-click → Inspect
2. Go to **Console** tab
3. Look for red error messages

**Common errors and solutions**:

#### Error: "Failed to load resource: 404"
```
GET http://localhost:3000/assets/founder-photo.jpg 404 (Not Found)
```
**Cause**: File doesn't exist or wrong path
**Solution**: 
- Verify file exists in `public/assets/`
- Check file name spelling
- Restart dev server

#### Error: "Image optimization error"
```
Error: Unable to optimize image
```
**Cause**: Image file is corrupted or invalid format
**Solution**:
- Re-save image as JPG
- Try different image file
- Check file isn't corrupted

#### Error: "Invalid src prop"
```
Error: Invalid src prop (/assets/founder-photo.jpg) on `next/image`
```
**Cause**: Next.js can't find or process the image
**Solution**:
- Verify file exists
- Check Next.js config allows local images
- Restart dev server

#### Error: "The requested resource isn't a valid image"
```
Error: The requested resource isn't a valid image
```
**Cause**: File is not a valid image format
**Solution**:
- Convert to proper JPG format
- Ensure file isn't corrupted
- Try re-downloading/re-saving image

### Step 10: Check Network Tab

In browser DevTools, check if image is being requested:

1. Open DevTools (F12)
2. Go to **Network** tab
3. Refresh page (F5)
4. Look for `founder-photo.jpg` in the list

**If you see the request**:
- Check the Status code (should be 200)
- If 404: File doesn't exist
- If 500: Server error processing image

**If you don't see the request**:
- Component might not be rendering
- Check React DevTools to verify About component is mounted

### Step 11: Test with Placeholder Image

To verify the component works, temporarily use a placeholder:

Edit `src/app/page.tsx`:

```typescript
founderPhoto: {
  url: 'https://placehold.co/400x400/png',  // Temporary placeholder
  alt: 'Placeholder founder photo',
  width: 400,
  height: 400,
  format: 'png',
},
```

**If placeholder shows**: Problem is with your image file
**If placeholder doesn't show**: Problem is with the component

### Step 12: Check File Permissions

Ensure the image file has proper read permissions:

**Mac/Linux**:
```bash
chmod 644 public/assets/founder-photo.jpg
```

**Windows**:
- Right-click file → Properties → Security
- Ensure "Read" permission is enabled

### Step 13: Verify Next.js Image Configuration

Check `next.config.ts` allows local images:

```typescript
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // No 'domains' or 'remotePatterns' needed for local images
  },
};
```

Local images (starting with `/`) should work by default.

### Step 14: Check for Ad Blockers

Some ad blockers might block images:

1. Temporarily disable ad blocker
2. Refresh page
3. Check if image appears

If image appears with ad blocker off, add exception for localhost.

## Quick Checklist

Before asking for help, verify:

- [ ] File exists at `public/assets/founder-photo.jpg`
- [ ] File name is exactly `founder-photo.jpg` (lowercase, hyphen, .jpg)
- [ ] Image is valid JPG format
- [ ] Image dimensions are at least 400x400px
- [ ] Image file size is under 500KB
- [ ] Path in code is `/assets/founder-photo.jpg`
- [ ] Development server has been restarted
- [ ] Browser cache has been cleared
- [ ] No errors in browser console
- [ ] File has read permissions

## Still Not Working?

If you've tried all steps above and image still doesn't show:

### Option 1: Use a Different Image

Try with a completely different image file:
1. Download a test image from https://placehold.co/800x800.jpg
2. Save as `founder-photo.jpg` in `public/assets/`
3. Restart dev server
4. Refresh browser

### Option 2: Check Component Rendering

Verify the About component is rendering:

1. Open React DevTools (F12 → Components tab)
2. Find `About` component
3. Check if `data.founderPhoto.url` has correct value
4. Verify component is visible (not hidden by CSS)

### Option 3: Inspect Element

Right-click where image should be → Inspect:

1. Look for `<img>` tag
2. Check `src` attribute value
3. Verify image dimensions aren't 0x0
4. Check for CSS hiding image (display: none, opacity: 0)

### Option 4: Check Build vs Dev

Try building and running production version:

```bash
npm run build
npm run start
```

Sometimes images work in production but not dev (or vice versa).

## Common Solutions Summary

| Problem | Solution |
|---------|----------|
| File doesn't exist | Add image to `public/assets/founder-photo.jpg` |
| Wrong file name | Rename to exactly `founder-photo.jpg` |
| Wrong format | Convert to JPG format |
| File too large | Compress to under 500KB |
| Wrong dimensions | Resize to 800x800px square |
| Image not loading | Restart dev server and clear browser cache |
| 404 error | Check file path and name spelling |
| Corrupted file | Re-save or use different image |
| Cached old image | Hard refresh browser (Ctrl+Shift+R) |

## Need More Help?

If none of these solutions work:

1. Check the browser console for specific error messages
2. Share the error message for more specific help
3. Verify your Next.js version: `npm list next`
4. Check if other images (hero, team members) are working
5. Try the placeholder image test to isolate the issue

## Prevention Tips

To avoid image issues in the future:

1. **Use consistent naming**: Always use lowercase, hyphens, and .jpg extension
2. **Optimize before uploading**: Resize and compress images first
3. **Test immediately**: Check images work right after adding them
4. **Keep backups**: Save original high-res versions separately
5. **Document paths**: Keep a list of all image paths in your project
