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

console.log(`Starting global search-and-replace for text-white -> text-black in: ${targetDir}`);
let count = 0;

walkDir(targetDir, (filePath) => {
  const ext = path.extname(filePath);
  if (['.tsx', '.ts', '.css', '.js'].includes(ext)) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      let updated = content;
      
      // Perform replacements
      let changed = false;
      
      if (updated.includes('text-white')) {
        updated = updated.replace(/text-white/g, 'text-black');
        changed = true;
      }
      
      // Handle opacity text-white/XX
      if (updated.includes('text-white/')) {
        updated = updated.replace(/text-white\//g, 'text-black/');
        changed = true;
      }
      
      // Handle light neutral texts that were used on dark backgrounds
      if (updated.includes('text-neutral-100')) {
        updated = updated.replace(/text-neutral-100/g, 'text-slate-850');
        changed = true;
      }
      if (updated.includes('text-neutral-200')) {
        updated = updated.replace(/text-neutral-200/g, 'text-slate-800');
        changed = true;
      }
      if (updated.includes('text-neutral-300')) {
        updated = updated.replace(/text-neutral-300/g, 'text-slate-700');
        changed = true;
      }
      if (updated.includes('text-slate-100')) {
        updated = updated.replace(/text-slate-100/g, 'text-slate-900');
        changed = true;
      }

      if (changed) {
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
