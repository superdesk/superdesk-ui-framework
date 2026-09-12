#!/usr/bin/env node
// Reads all .svg files from app/img/icons/, builds a <symbol>-based sprite,
// and writes sprite.svg + app-typescript/components/IconV2/sprite.ts, plus
// app/styles/_icon-mask-images.scss for the symbols the stylesheets draw as CSS masks.
// Run via: npm run build:icons
'use strict';

const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../app/img/icons');
const spriteOutPath = path.join(iconsDir, 'sprite.svg');
const tsOutPath = path.join(__dirname, '../app-typescript/components/IconV2/sprite.ts');
const stylesDir = path.join(__dirname, '../app/styles');
const masksOutPath = path.join(stylesDir, '_icon-mask-images.scss');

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
    const INHERITED_ATTRS = ['fill', 'stroke', 'stroke-linecap', 'stroke-linejoin'];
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
writeMaskImages();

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

// Inlines only the symbols named in icon-mask / icon-mask-image calls, so the CSS carries the
// handful of icons it draws rather than the whole sprite.
function writeMaskImages() {
    const usage = /icon-mask(?:-image)?\(\s*['"]?([a-z0-9-]+)/g;
    const names = new Set();

    for (const file of listScssFiles(stylesDir)) {
        if (file === masksOutPath) {
            continue;
        }

        for (const match of fs.readFileSync(file, 'utf8').matchAll(usage)) {
            names.add(match[1]);
        }
    }

    const sorted = [...names].sort();
    const missing = sorted.filter((name) => !fs.existsSync(path.join(iconsDir, `${name}.svg`)));

    if (missing.length > 0) {
        console.error(`Error: icon-mask names with no SVG in app/img/icons/: ${missing.join(', ')}`);
        process.exit(1);
    }

    const entries = sorted.map((name) => {
        const svg = fs.readFileSync(path.join(iconsDir, `${name}.svg`), 'utf8');

        return `    '${name}': "${toDataUri(svg)}",\n`;
    });

    // Data only: stylesheets loaded through meta.load-css would re-emit any CSS this module produced.
    fs.writeFileSync(
        masksOutPath,
        `// AUTO-GENERATED — do not edit manually.\n` +
            `// Source: app/img/icons/*.svg, for the names passed to the mixins in _icon-mask.scss.\n` +
            `// Regenerate with npm run build:icons after naming a new symbol, then commit the result.\n\n` +
            `$images: (\n${entries.join('')});\n`,
    );
    console.log(`Generated ${sorted.length} mask image${sorted.length === 1 ? '' : 's'} → _icon-mask-images.scss`);
}

// A mask reads only the alpha channel, so the stroke colour just has to be opaque.
function toDataUri(svg) {
    const compact = svg
        .replace(/<\?xml[^>]*\?>/g, '')
        .replace(/>\s+</g, '><')
        .replace(/\s+/g, ' ')
        .replace(/currentColor/g, 'black')
        .replace(/"/g, "'")
        .trim();

    return `data:image/svg+xml,${compact.replace(/[%#<>]/g, (char) => encodeURIComponent(char))}`;
}

function listScssFiles(dir) {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        const full = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            return listScssFiles(full);
        }

        return entry.name.endsWith('.scss') ? [full] : [];
    });
}
