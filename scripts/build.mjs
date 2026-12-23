// data/catalogue.json is the one source. This writes the copy the page loads.
import fs from 'node:fs';
const root=new URL('..',import.meta.url),j=fs.readFileSync(new URL('data/catalogue.json',root),'utf8');JSON.parse(j);
fs.writeFileSync(new URL('public/data.js',root),'const CATALOGUE = '+j.trim()+';\n');console.log('public/data.js written');
