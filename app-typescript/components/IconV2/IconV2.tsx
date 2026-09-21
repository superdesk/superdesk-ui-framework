import React from 'react';
import {spriteContent} from './sprite';
import {isSpriteSymbol} from './legacy-icon-compat';

const iconSizes = {
    'x-small': 12,
    'small': 16,
    'small-medium': 20,
    'medium': 24,
    'large': 32,
    'x-large': 40,
    '2x-large': 48,
} as const;

/** The pixel size `IconV2` draws `size` at, for markup that writes its own `<svg>`. */
export function getSpriteIconPixels(size: keyof typeof iconSizes): number {
    return iconSizes[size];
}

export interface IIconV2Props {
    name: string;
    size?: keyof typeof iconSizes;
    className?: string;
    ariaLabel?: string;
    /** A runtime colour value, for the cases a `color--*` class cannot cover. */
    color?: string;
}

const SPRITE_ID = 'sd-icon-v2-sprite';

/**
 * Puts the sprite's <symbol> elements in the document, once.
 *
 * The sprite ships as a string rather than a fetchable file, so nothing is in the DOM until
 * this runs and a <use href="#icon-*"> resolves to nothing. `IconV2` calls it on render, but
 * markup that writes its own <svg><use> — Angular templates, plain HTML — must have it called
 * at bootstrap instead.
 */
export function injectIconSprite(): void {
    if (typeof document === 'undefined' || spriteContent === '') {
        return;
    }
    if (document.getElementById(SPRITE_ID) != null) {
        return;
    }
    // Called at bootstrap the document may still be parsing, so there is no body to insert into.
    if (document.body == null) {
        document.addEventListener('DOMContentLoaded', injectIconSprite, {once: true});
        return;
    }
    const container = document.createElement('div');
    container.innerHTML = spriteContent;
    const svgEl = container.firstChild as HTMLElement | null;
    if (svgEl) {
        svgEl.id = SPRITE_ID;
        document.body.insertBefore(svgEl, document.body.firstChild);
    }
}

const warnedNames: {[name: string]: true} = {};

/**
 * A `<use>` pointing at a symbol the sprite does not carry draws nothing and raises no error, so an
 * unresolved name is invisible rather than loud. Callers are meant to send legacy names through
 * `getSpriteIcon` and render the icon font when it returns null; this catches the ones that do not.
 */
function warnMissingSymbol(name: string): void {
    if (warnedNames[name] === true) {
        return;
    }

    warnedNames[name] = true;

    console.warn(
        `IconV2: the sprite has no "icon-${name}" symbol, so nothing will render. `
        + 'Resolve the name with getSpriteIcon() and fall back to the icon font when it returns null.',
    );
}

export function IconV2({name, size = 'small', className, ariaLabel, color}: IIconV2Props): JSX.Element {
    injectIconSprite();

    if (!isSpriteSymbol(name)) {
        warnMissingSymbol(name);
    }

    const px = iconSizes[size];
    const ariaProps = ariaLabel != null
        ? {'aria-label': ariaLabel}
        : {'aria-hidden': true as const};

    const classes = ['sd-icon-v2', className].filter(Boolean).join(' ');

    return (
        <svg
            width={px}
            height={px}
            focusable="false"
            className={classes}
            style={color != null ? {color} : undefined}
            {...ariaProps}
        >
            <use href={`#icon-${name}`} />
        </svg>
    );
}
