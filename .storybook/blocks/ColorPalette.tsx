import React from 'react';
import {collectClasses} from './UtilityTable';

const PALETTE_CLASS = /^([a-z]+)-(\d{3})$/;

/** Swatches for the palette classes in the loaded stylesheets, one row per hue in stylesheet order. */
export const ColorPalette = () => {
    const [hues] = React.useState(() => {
        const byHue = new Map<string, Array<string>>();

        collectClasses(PALETTE_CLASS, undefined).forEach(({className, declarations}) => {
            // Palette classes use the token of the same name; this skips others, like `opacity-100`.
            if (!declarations.some(({value}) => value === `var(--${className})`)) {
                return;
            }

            const hue = PALETTE_CLASS.exec(className)![1];

            byHue.set(hue, [...(byHue.get(hue) ?? []), className]);
        });

        return Array.from(byHue.entries());
    });

    return (
        <div className="color-palette sb-unstyled">
            {hues.map(([hue, classNames]) => (
                <div key={hue} className="color-palette__hue">
                    <h4 className="color-palette__name">{hue}</h4>
                    <div className="color-palette__swatches">
                        {classNames.map((className) => (
                            <div key={className} className="color-palette__swatch">
                                <div className={`color-palette__color ${className}`} />
                                <code>{className}</code>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
