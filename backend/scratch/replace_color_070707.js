const fs = require('fs');
const path = require('path');

const targetDir = path.resolve(__dirname, '../../frontend/src');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

console.log(`Starting global find-and-replace in: ${targetDir}`);
let count = 0;

walkDir(targetDir, (filePath) => {
  const ext = path.extname(filePath);
  if (['.tsx', '.ts', '.css', '.js'].includes(ext)) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      if (content.includes('#070707')) {
        // Case-insensitive replace for #070707
        const updated = content.replace(/#070707/gi, '#f6f6f6');
        fs.writeFileSync(filePath, updated, 'utf8');
        console.log(`✅ Modified: ${path.relative(targetDir, filePath)}`);
        count++;
      }
    } catch (e) {
      console.error(`❌ Error processing ${filePath}:`, e.message);
    }
  }
});

console.log(`Finished! Total files modified: ${count}`);
