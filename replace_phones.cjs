const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('c:/Users/Codehub/.gemini/antigravity/scratch/POS_masters_web/app', function(filePath) {
  if (filePath.endsWith('.vue') || filePath.endsWith('.js') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace incorrect formatted numbers
    content = content.replace(/071 279 3594/g, '070 296 7270');
    // Replace incorrect unformatted numbers
    content = content.replace(/0712793594/g, '0702967270');

    // In contact.vue, recipients array has '0712793594', '0702967270'.
    // If it becomes '0702967270', '0702967270' it's a duplicate, but JS Set/backend can handle it, or we fix it:
    content = content.replace(/'0702967270', '0702967270'/g, "'0710639781', '0702967270'");

    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Updated', filePath);
    }
  }
});
