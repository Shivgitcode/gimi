const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
const version = packageJson.version;

console.log('\x1b[36m%s\x1b[0m', '---------------------------------------------------');
console.log('\x1b[32m%s\x1b[0m', `  Gimi CLI successfully installed! (v${version})`);
console.log('\x1b[36m%s\x1b[0m', '---------------------------------------------------');
console.log('');
console.log('  Run \x1b[33mgimi init\x1b[0m to configure your AI provider.');
console.log('  Run \x1b[33mgimi help\x1b[0m to see available commands.');
console.log('');
