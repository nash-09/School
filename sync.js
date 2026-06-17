const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'header.html' && f !== 'footer.html');

let indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

const headerRegex = /<!-- Header Area Start -->[\s\S]*?<!-- Header Area End -->/;
const footerRegex = /<!-- Footer Start -->[\s\S]*?<!-- Footer End -->/;

const headerMatch = indexHtml.match(headerRegex);
const footerMatch = indexHtml.match(footerRegex);

if (headerMatch) fs.writeFileSync(path.join(dir, 'header.html'), headerMatch[0]);
if (footerMatch) fs.writeFileSync(path.join(dir, 'footer.html'), footerMatch[0]);

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    content = content.replace(headerRegex, '<div id="common-header"></div>');
    content = content.replace(footerRegex, '<div id="common-footer"></div>');
    
    fs.writeFileSync(path.join(dir, file), content);
});

console.log('Done');
