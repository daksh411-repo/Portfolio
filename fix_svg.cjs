const fs = require('fs');
const files = ['python.svg', 'cpp.svg', 'c.svg', 'pandas.svg', 'numpy.svg'];

files.forEach(f => {
  const path = 'public/images/' + f;
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(/<svg[^>]*>/i, '');
  const newSvg = '<svg width="1024" height="512" viewBox="-236 -86 600 300" xmlns="http://www.w3.org/2000/svg"><rect x="-2000" y="-2000" width="4000" height="4000" fill="#ffffff" />' + content;
  fs.writeFileSync(path, newSvg);
});
