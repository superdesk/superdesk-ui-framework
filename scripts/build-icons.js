#!/usr/bin/env node
// Reads all .svg files from app/img/icons/, builds a <symbol>-based sprite,
// and writes sprite.svg + app-typescript/components/IconV2/sprite.ts.
// Run via: npm run build:icons
'use strict';

const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../app/img/icons');
const spriteOutPath = path.join(iconsDir, 'sprite.svg');
const tsOutPath = path.join(__dirname, '../app-typescript/components/IconV2/sprite.ts');

const svgFiles = fs
    .readdirSync(iconsDir)
    .filter((f) => f.endsWith('.svg') && f !== 'sprite.svg')
    .sort();

if (svgFiles.length === 0) {
    console.warn('Warning: no SVG source files found in app/img/icons/ — sprite will be empty');
    writeOutputs('', []);
    process.exit(0);
}

const symbols = svgFiles.map((file) => {
    const id = 'icon-' + path.basename(file, '.svg');
    const raw = fs.readFileSync(path.join(iconsDir, file), 'utf8');

    const outerSvgAttrs = (raw.match(/<svg([^>]*)>/) || [])[1] || '';

    const viewBoxMatch = outerSvgAttrs.match(/viewBox="([^"]+)"/);
    const viewBox = viewBoxMatch ? ` viewBox="${viewBoxMatch[1]}"` : '';

    // Forward presentation attributes from the outer <svg> to the <symbol> so
    // inner paths that rely on inheritance (e.g. stroke, fill, stroke-width) still work.
    const INHERITED_ATTRS = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'];
    const inherited = INHERITED_ATTRS.map((attr) => {
        const m = outerSvgAttrs.match(new RegExp(`${attr}="([^"]+)"`));
        return m ? ` ${attr}="${m[1]}"` : '';
    }).join('');

    // Strip XML declaration and extract inner SVG content
    const inner = raw
        .replace(/<\?xml[^>]*\?>/g, '')
        .replace(/<!DOCTYPE[^>]*>/g, '')
        .replace(/<svg[^>]*>/, '')
        .replace(/<\/svg>/, '')
        .trim();

    return `  <symbol id="${id}"${viewBox}${inherited}>\n    ${inner}\n  </symbol>`;
});

const spriteString = [
    '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
    ...symbols,
    '</svg>',
].join('\n') + '\n';

writeOutputs(spriteString, svgFiles);

function writeOutputs(sprite, files) {
    fs.writeFileSync(spriteOutPath, sprite);
    fs.writeFileSync(
        tsOutPath,
        `// AUTO-GENERATED — do not edit manually.\n` +
        `// Source: app/img/icons/*.svg\n` +
        `// Regenerate with npm run build:icons whenever SVG source files change, then commit the result.\n` +
        `export const spriteContent: string = ${JSON.stringify(sprite)};\n`,
    );
    if (files.length > 0) {
        console.log(
            `Generated ${files.length} icon${files.length === 1 ? '' : 's'} → sprite.svg + sprite.ts`,
        );
    } else {
        console.log('Generated empty sprite → sprite.svg + sprite.ts');
    }
}
