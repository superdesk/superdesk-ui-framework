import * as React from 'react';
import {Tooltip} from '../../../../app-typescript';
import {useCopyToClipboard} from '../../../utils/useCopyToClipboard';

const shades = ['050', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];

const colorScales = [
    'red',
    'orange',
    'amber',
    'yellow',
    'lime',
    'green',
    'emerald',
    'teal',
    'cyan',
    'sky',
    'blue',
    'indigo',
    'violet',
    'purple',
    'fuchsia',
    'pink',
    'rose',
    'slate',
    'gray',
    'zinc',
    'neutral',
    'stone',
];

function ColorScaleSwatches({scale}: {scale: string}) {
    const [copiedClassName, handleCopyClassName] = useCopyToClipboard();

    return (
        <div className="color-palette-scale">
            <h4 className="docs-page__h4">{scale.charAt(0).toUpperCase() + scale.slice(1)}</h4>
            <div className="color-palette-scale__swatches">
                {shades.map((shade) => {
                    const cls = `${scale}-${shade}`;

                    return (
                        <div key={shade} className="color-palette-scale__swatch">
                            <div className={`color-palette-scale__swatch-color ${cls}`}></div>
                            <span className="color-palette-scale__swatch-classname-row">
                                <Tooltip content="Copy class name">
                                    <button
                                        type="button"
                                        className={`color-palette-scale__copy-button${copiedClassName === cls ? ' is-copied' : ''}`}
                                        onClick={() => handleCopyClassName(cls)}
                                        aria-label={`Copy class name ${cls}`}
                                    >
                                        <span className="color-palette-scale__swatch-classname">
                                            {copiedClassName === cls ? 'Copied!' : cls}
                                        </span>
                                        <svg
                                            width="15"
                                            height="15"
                                            viewBox="0 0 15 15"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67158 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67158 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z"
                                                fill="currentColor"
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                            ></path>
                                        </svg>
                                    </button>
                                </Tooltip>
                            </span>
                            <span className="color-palette-scale__swatch-variable">{`--${cls}`}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

class ExtendedColorPaletteUtilitiesDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Extended Color Palette</h2>
                <p className="docs-page__paragraph">
                    Utility classes for applying raw palette colors as <code>background-color</code>.{' '}
                    <strong>Use sparingly!</strong> These are primitive color tokens and should only be used in special
                    cases where the standard semantic colors are insufficient — for example, when additional distinct
                    colors are needed for components like <em>Labels</em> or <em>Badges</em>. Always prefer semantic
                    color utilities <code>surface-color-*</code> in all other situations.
                </p>

                {colorScales.map((scale) => (
                    <ColorScaleSwatches key={scale} scale={scale} />
                ))}
            </section>
        );
    }
}

export {ExtendedColorPaletteUtilitiesDoc};
