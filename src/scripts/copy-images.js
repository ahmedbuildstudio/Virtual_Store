const fs = require('fs');
const path = require('path');

// Source and destination directories
const srcDir = path.join(__dirname, '../build/static/media');
const destDir = path.join(__dirname, '../public/static/media');

function copyImages() {
  console.log('Copying images from build to public folder...\n');

  try {
    // Read source directory
    const files = fs.readdirSync(srcDir);
    console.log(`Found ${files.length} image files\n`);

    // Create destination directory if it doesn't exist
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
      console.log(`Created directory: ${destDir}`);
    }

    // Copy each file
    let copied = 0;
    files.forEach(file => {
      const srcPath = path.join(srcDir, file);
      const destPath = path.join(destDir, file);

      if (fs.statSync(srcPath).isFile()) {
        fs.copyFileSync(srcPath, destPath);
        copied++;
      }
    });

    console.log(`\nSuccessfully copied ${copied} images!`);
    console.log(`Source: ${srcDir}`);
    console.log(`Destination: ${destDir}`);
    console.log('\nNow you can run the seed script again with correct paths.');
  } catch (error) {
    console.error('Error copying images:', error.message);
  }
}

copyImages();

