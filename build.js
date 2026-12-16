// Baut index.html (Web-Tool, eine Datei) und cbp2sbp.js (CLI, eine Datei)
const esbuild = require('esbuild');
const fs = require('fs');

(async () => {
  const web = await esbuild.build({
    entryPoints: ['src/web-entry.js'], bundle: true, minify: true, write: false,
    format: 'iife', globalName: 'CBP', platform: 'browser', logLevel: 'warning',
  });
  const js = web.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  const tpl = fs.readFileSync('src/template.html', 'utf8');
  fs.writeFileSync('index.html', tpl.replace('/*BUNDLE*/', () => js));

  await esbuild.build({
    entryPoints: ['src/cli-entry.js'], bundle: true, platform: 'node', outfile: 'cbp2sbp.js', logLevel: 'warning',
  });
  console.log('Fertig: index.html (' + Math.round(fs.statSync('index.html').size / 1024) + ' KB), cbp2sbp.js');
})();
