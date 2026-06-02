import React from 'react';
import {spriteContent} from './sprite';

const iconSizes = {
    'x-small': 12,
    'small': 16,
    'large': 24,
    'x-large': 32,
    'xx-large': 48,
} as const;

export interface IIconV2Props {
    name: string;
    size?: keyof typeof iconSizes;
    className?: string;
    ariaLabel?: string;
}

let spriteInjected = false;

function injectSprite(): void {
    if (spriteInjected || typeof document === 'undefined' || spriteContent === '') {
        return;
    }
    spriteInjected = true;
    const container = document.createElement('div');
    container.innerHTML = spriteContent;
    const svgEl = container.firstChild;
    if (svgEl) {
        document.body.insertBefore(svgEl, document.body.firstChild);
    }
}

export function IconV2({name, size = 'small', className, ariaLabel}: IIconV2Props): JSX.Element {
    injectSprite();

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
