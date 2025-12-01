const fs = require('fs');
const path = require('path');

const blocksDir = path.join(__dirname, '../exports/blocks');
const outputFile = path.join(__dirname, '../exports/all-blocks.json');

// Ensure the output directory exists
const outputDir = path.dirname(outputFile);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.readdir(blocksDir, (err, files) => {
  if (err) {
    console.error('Error reading blocks directory:', err);
    process.exit(1);
  }

  const jsonFiles = files.filter(file => path.extname(file).toLowerCase() === '.json');
  const allBlocks = [];

  jsonFiles.forEach(file => {
    const filePath = path.join(blocksDir, file);
    try {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const blockData = JSON.parse(fileContent);
      
      if (Array.isArray(blockData)) {
        allBlocks.push(...blockData);
      } else {
        allBlocks.push(blockData);
      }
    } catch (parseErr) {
      console.error(`Error parsing file ${file}:`, parseErr);
    }
  });

  // Sort blocks by name for deterministic output
  allBlocks.sort((a, b) => {
    const nameA = a.name || '';
    const nameB = b.name || '';
    return nameA.localeCompare(nameB);
  });

  fs.writeFile(outputFile, JSON.stringify(allBlocks, null, 2), (writeErr) => {
    if (writeErr) {
      console.error('Error writing output file:', writeErr);
      process.exit(1);
    }
    console.log(`Successfully combined ${allBlocks.length} blocks into ${outputFile}`);
  });
});
