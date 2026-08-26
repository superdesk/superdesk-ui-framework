#!/usr/bin/env node
// Cleans up SVG files in app/img/icons-sandbox/ in place.
// Run via: npm run clean:icons-sandbox
//
// To add a new rule: write a function (svg: string) => string and add it to the `transforms` array.

'use strict';

const fs = require('fs');
const path = require('path');

const sandboxDir = path.join(__dirname, '../app/img/icons-sandbox');

// ---------------------------------------------------------------------------
// Transform pipeline
// Each function receives an SVG string and returns a transformed SVG string.
// Add, remove, or reorder steps here.
// ---------------------------------------------------------------------------

const transforms = [
    removeStyleElements,
    removeStyleAttributes,
    removeClassAttributes,
    normalizeStrokeColor,
    normalizeFill,
    normalizeStrokeWidth,
    normalizeStrokeCapAndJoin,
    ensureRootAttributes,
];

// Attributes every icon's root <svg> should carry. Added only when absent.
const rootAttributes = {
    'fill': 'none',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
};

// Remove <style>...</style> blocks
function removeStyleElements(svg) {
    return svg.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
}

// Remove inline style="..." attributes
function removeStyleAttributes(svg) {
    return svg.replace(/\s+style="[^"]*"/g, '');
}

// Remove class="..." attributes
function removeClassAttributes(svg) {
    return svg.replace(/\s+class="[^"]*"/g, '');
}

// stroke="<hardcoded color>" → stroke="currentColor"
// Leaves stroke="none", stroke="currentColor", stroke="inherit", stroke="transparent", stroke="url(...)" as-is
function normalizeStrokeColor(svg) {
    return svg.replace(
        /stroke="(?!(none|currentColor|inherit|transparent|url\())[^"]+"/g,
        'stroke="currentColor"',
    );
}

// fill="<any>" → fill="none"  (icons are stroke-only)
// Leaves fill="none" and fill="url(...)" as-is; fill-rule and fill-opacity are untouched
function normalizeFill(svg) {
    return svg.replace(/fill="(?!(none|url\())[^"]*"/g, 'fill="none"');
}

// stroke-width="<any>" → stroke-width="1.5"  (only where the attribute already exists)
function normalizeStrokeWidth(svg) {
    return svg.replace(/stroke-width="[^"]+"/g, 'stroke-width="1.5"');
}

// stroke-linecap / stroke-linejoin → "round"  (only where the attribute already exists,
// so a child element can't override the rounded root with butt/miter)
function normalizeStrokeCapAndJoin(svg) {
    return svg.replace(/stroke-(linecap|linejoin)="[^"]*"/g, 'stroke-$1="round"');
}

// Add any missing `rootAttributes` to the root <svg> tag; existing values are left alone
function ensureRootAttributes(svg) {
    return svg.replace(/<svg\b[^>]*>/i, (tag) =>
        Object.entries(rootAttributes).reduce((result, [name, value]) => {
            const alreadySet = new RegExp(`\\s${name}\\s*=`, 'i').test(result);

            return alreadySet
                ? result
                : result.replace(/\s*(\/?)>$/, ` ${name}="${value}"$1>`);
        }, tag),
    );
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

const svgFiles = fs.readdirSync(sandboxDir).filter((f) => f.endsWith('.svg'));

if (svgFiles.length === 0) {
    console.log('No SVG files found in app/img/icons-sandbox/.');
    process.exit(0);
}

let changed = 0;

for (const file of svgFiles) {
    const filePath = path.join(sandboxDir, file);
    const original = fs.readFileSync(filePath, 'utf8');
    const result = transforms.reduce((svg, fn) => fn(svg), original);

    if (result !== original) {
        fs.writeFileSync(filePath, result, 'utf8');
        console.log(`  updated  ${file}`);
        changed++;
    } else {
        console.log(`  ok       ${file}`);
    }
}

console.log(`\nDone. ${changed} file${changed === 1 ? '' : 's'} updated.`);
