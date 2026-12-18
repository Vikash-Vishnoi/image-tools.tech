const fs = require('fs');
const path = require('path');

const filesToFix = [
  path.join(__dirname, 'frontend', 'src', 'lib', 'seo', 'toolData.ts'),
  path.join(__dirname, 'frontend', 'src', 'lib', 'seo', 'metadata.ts')
];

const replacements = [
  [/â€”/g, "—"],
  [/â€“/g, "–"],
  [/â€˜/g, "‘"],
  [/â€™/g, "’"],
  [/â€œ/g, "“"],
  [/â€/g, "”"], // In normalize.ts it has â€ which is \u00e2\u20ac\ufffd, let's just copy the exact string from normalize.ts later if needed, but we can do a broad match. Wait, let's just use the exact strings from normalize.ts.
  [/Ã—/g, "×"],
];

for (const file of filesToFix) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    for (const [from, to] of replacements) {
      content = content.replace(from, to);
    }
    // Also replace the specific weird right double quote mojibake
    content = content.replace(/â€/g, "”"); 
    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Fixed ${file}`);
    } else {
      console.log(`No changes needed in ${file}`);
    }
  } else {
    console.log(`File not found: ${file}`);
  }
}
