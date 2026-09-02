import React from 'react';
import {spriteContent} from './sprite';

const iconSizes = {
    'x-small': 12,
    'small': 16,
    'medium': 24,
    'large': 32,
    'x-large': 48,
} as const;

export interface IIconV2Props {
    name: string;
    size?: keyof typeof iconSizes;
    className?: string;
    ariaLabel?: string;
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

export function IconV2({name, size = 'small', className, ariaLabel}: IIconV2Props): JSX.Element {
    injectIconSprite();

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
            {...ariaProps}
        >
            <use href={`#icon-${name}`} />
        </svg>
    );
}
