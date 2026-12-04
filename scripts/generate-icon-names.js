#!/usr/bin/env node
// Reads $sd-icon-font from app/styles/_icon-font.scss and writes
// app-typescript/components/iconNames.ts. Run via: npm run generate-icon-names
'use strict';

const fs = require('fs');
const path = require('path');
const prettier = require('prettier');

const scssPath = path.join(__dirname, '../app/styles/_icon-font.scss');
const outPath = path.join(__dirname, '../app-typescript/components/iconNames.ts');

const scss = fs.readFileSync(scssPath, 'utf8');

const mapMatch = scss.match(/\$sd-icon-font:\s*\(([\s\S]*?)\);/);
if (!mapMatch) {
    console.error('ERROR: Could not find $sd-icon-font map in', scssPath);
    process.exit(1);
}

const names = [...mapMatch[1].matchAll(/^\s+([\w-]+)\s*:/gm)].map((m) => m[1]);
if (names.length === 0) {
    console.error('ERROR: No icon names found in $sd-icon-font map');
    process.exit(1);
}

const output = `\
// AUTO-GENERATED — do not edit manually.
// Source: app/styles/_icon-font.scss ($sd-icon-font map)
// Regenerate: npm run generate-icon-names
export const ICON_NAMES = ${JSON.stringify(names, null, 4)} as const;
`;

// Formatted with the repo's prettier config so the generated file passes `npm run lint`.
prettier
    .resolveConfig(outPath)
    .then((config) => prettier.format(output, {...config, filepath: outPath}))
    .then((formatted) => {
        fs.writeFileSync(outPath, formatted);
        console.log(`Generated ${names.length} icon names → ${path.relative(process.cwd(), outPath)}`);
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
