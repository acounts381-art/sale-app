const fs = require('fs');
fs.mkdirSync('www', { recursive: true });
let h = fs.readFileSync('src/index.html', 'utf8');
// Excel library ko local file se load karo (APK offline chale)
h = h.replace(/<script src="https:\/\/cdnjs[^"]*xlsx[^"]*"><\/script>/, '<script src="xlsx.full.min.js"></script>');
// Bluetooth printer bridge
h = h.replace('</body>', '<script src="printer.js"></script>\n</body>');
fs.writeFileSync('www/index.html', h);
fs.copyFileSync('node_modules/xlsx/dist/xlsx.full.min.js', 'www/xlsx.full.min.js');
console.log('www ready');
