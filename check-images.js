/**
 * Image Diagnostic Script
 * Run this to check if all required images exist
 * Usage: node check-images.js
 */

const fs = require('fs');
const path = require('path');

const requiredImages = [
  // Hero
  { path: 'public/assets/hero-bg.jpg', name: 'Hero Background', required: true },
  
  // About
  { path: 'public/assets/founder-photo.jpg', name: 'Founder Photo', required: true },
  { path: 'public/assets/team-mike.jpg', name: 'Team Member - Mike', required: false },
  { path: 'public/assets/team-lisa.jpg', name: 'Team Member - Lisa', required: false },
  
  // Services Icons
  { path: 'public/assets/icons/web-development.svg', name: 'Web Development Icon', required: false },
  { path: 'public/assets/icons/ecommerce.svg', name: 'E-commerce Icon', required: false },
  { path: 'public/assets/icons/web-app.svg', name: 'Web App Icon', required: false },
  { path: 'public/assets/icons/optimization.svg', name: 'Optimization Icon', required: false },
  { path: 'public/assets/icons/maintenance.svg', name: 'Maintenance Icon', required: false },
  { path: 'public/assets/icons/consulting.svg', name: 'Consulting Icon', required: false },
  
  // Portfolio
  { path: 'public/assets/portfolio-ecommerce.jpg', name: 'Portfolio - E-commerce', required: false },
  { path: 'public/assets/portfolio-dashboard.jpg', name: 'Portfolio - Dashboard', required: false },
  { path: 'public/assets/portfolio-restaurant.jpg', name: 'Portfolio - Restaurant', required: false },
  { path: 'public/assets/portfolio-fitness.jpg', name: 'Portfolio - Fitness', required: false },
  
  // Client Logos (Portfolio)
  { path: 'public/assets/client-techstart-logo.png', name: 'Client Logo - TechStart', required: false },
  { path: 'public/assets/client-dataflow-logo.png', name: 'Client Logo - DataFlow', required: false },
  { path: 'public/assets/client-fitlife-logo.png', name: 'Client Logo - FitLife', required: false },
  
  // Testimonials
  { path: 'public/assets/testimonial-jennifer.jpg', name: 'Testimonial - Jennifer', required: false },
  { path: 'public/assets/testimonial-michael.jpg', name: 'Testimonial - Michael', required: false },
  { path: 'public/assets/testimonial-maria.jpg', name: 'Testimonial - Maria', required: false },
  { path: 'public/assets/testimonial-david.jpg', name: 'Testimonial - David', required: false },
  { path: 'public/assets/testimonial-sarah-kim.jpg', name: 'Testimonial - Sarah Kim', required: false },
  
  // Process Icons
  { path: 'public/assets/icons/discovery.svg', name: 'Process - Discovery Icon', required: false },
  { path: 'public/assets/icons/design.svg', name: 'Process - Design Icon', required: false },
  { path: 'public/assets/icons/development.svg', name: 'Process - Development Icon', required: false },
  { path: 'public/assets/icons/testing.svg', name: 'Process - Testing Icon', required: false },
  { path: 'public/assets/icons/launch.svg', name: 'Process - Launch Icon', required: false },
  { path: 'public/assets/icons/support.svg', name: 'Process - Support Icon', required: false },
  
  // Social Proof Logos
  { path: 'public/assets/logos/techstart-logo.png', name: 'Social Proof - TechStart', required: false },
  { path: 'public/assets/logos/dataflow-logo.png', name: 'Social Proof - DataFlow', required: false },
  { path: 'public/assets/logos/bellavista-logo.png', name: 'Social Proof - Bella Vista', required: false },
  { path: 'public/assets/logos/fitlife-logo.png', name: 'Social Proof - FitLife', required: false },
  { path: 'public/assets/logos/growthtech-logo.png', name: 'Social Proof - GrowthTech', required: false },
  { path: 'public/assets/logos/innovate-logo.png', name: 'Social Proof - Innovate', required: false },
  { path: 'public/assets/logos/nexus-logo.png', name: 'Social Proof - Nexus', required: false },
  
  // SEO
  { path: 'public/assets/og-image.jpg', name: 'Open Graph Image', required: false },
];

console.log('\n🔍 Checking images...\n');

let foundCount = 0;
let missingCount = 0;
let missingRequired = [];
let missingOptional = [];

requiredImages.forEach(image => {
  const exists = fs.existsSync(image.path);
  
  if (exists) {
    const stats = fs.statSync(image.path);
    const sizeKB = (stats.size / 1024).toFixed(2);
    console.log(`✅ ${image.name}`);
    console.log(`   Path: ${image.path}`);
    console.log(`   Size: ${sizeKB} KB\n`);
    foundCount++;
  } else {
    if (image.required) {
      console.log(`❌ ${image.name} (REQUIRED)`);
      console.log(`   Missing: ${image.path}\n`);
      missingRequired.push(image);
    } else {
      console.log(`⚠️  ${image.name} (optional)`);
      console.log(`   Missing: ${image.path}\n`);
      missingOptional.push(image);
    }
    missingCount++;
  }
});

console.log('\n📊 Summary:');
console.log(`   Found: ${foundCount} images`);
console.log(`   Missing: ${missingCount} images`);
console.log(`   Required missing: ${missingRequired.length}`);
console.log(`   Optional missing: ${missingOptional.length}\n`);

if (missingRequired.length > 0) {
  console.log('⚠️  REQUIRED IMAGES MISSING:');
  missingRequired.forEach(img => {
    console.log(`   - ${img.name}: ${img.path}`);
  });
  console.log('\n❗ Add these images before running the website!\n');
}

if (missingOptional.length > 0) {
  console.log('ℹ️  Optional images missing (website will work without these):');
  missingOptional.forEach(img => {
    console.log(`   - ${img.name}`);
  });
  console.log('\n');
}

if (missingRequired.length === 0) {
  console.log('✅ All required images are present!\n');
}

// Check for common issues
console.log('🔧 Checking for common issues...\n');

// Check if directories exist
const dirs = [
  'public/assets',
  'public/assets/icons',
  'public/assets/logos'
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    console.log(`⚠️  Directory missing: ${dir}`);
    console.log(`   Create it with: mkdir -p ${dir}\n`);
  }
});

// Check founder photo specifically
const founderPhotoPath = 'public/assets/founder-photo.jpg';
if (fs.existsSync(founderPhotoPath)) {
  const stats = fs.statSync(founderPhotoPath);
  const sizeKB = (stats.size / 1024).toFixed(2);
  
  console.log('👤 Founder Photo Details:');
  console.log(`   ✅ File exists`);
  console.log(`   📏 Size: ${sizeKB} KB`);
  
  if (stats.size > 500 * 1024) {
    console.log(`   ⚠️  File is large (> 500KB). Consider compressing.`);
  } else {
    console.log(`   ✅ File size is good`);
  }
  
  console.log(`   📅 Last modified: ${stats.mtime.toLocaleString()}`);
  console.log('\n');
} else {
  console.log('❌ Founder photo is missing!');
  console.log('   This is a required image for the About section.');
  console.log('   Add your photo to: public/assets/founder-photo.jpg\n');
}

console.log('💡 Tips:');
console.log('   - Restart dev server after adding images: npm run dev');
console.log('   - Clear browser cache: Ctrl+Shift+R (or Cmd+Shift+R on Mac)');
console.log('   - Check browser console (F12) for errors');
console.log('   - See IMAGE_SETUP_GUIDE.md for detailed instructions\n');
