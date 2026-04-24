import * as React from 'react';

class ShadowUtilitiesDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Shadow</h2>
                <p className="docs-page__paragraph">Utility classes for managing the shadow depth of an element.</p>

                <div className="docs-page__container-block--box-shadow">
                    <h3 className="docs-page__h3">box-shadow</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>shadow--z1</td>
                                    <td>{'box-shadow: var(--shadow-z1);'}</td>
                                </tr>
                                <tr>
                                    <td>shadow--z2</td>
                                    <td>{'box-shadow: var(--shadow-z2);'}</td>
                                </tr>
                                <tr>
                                    <td>shadow--z3</td>
                                    <td>{'box-shadow: var(--shadow-z3);'}</td>
                                </tr>
                                <tr>
                                    <td>shadow--z4</td>
                                    <td>{'box-shadow: var(--shadow-z4);'}</td>
                                </tr>
                                <tr>
                                    <td>shadow--none</td>
                                    <td>{'box-shadow: none;'}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="docs-page__container-block">
                        <h4 className="docs-page__h4">Usage</h4>
                        <div className="docs-page__code-window">
                            <div className="sd-grid-list">
                                <div className="docs-page__example-box shadow--z1">
                                    <p>shadow--z1</p>
                                </div>
                                <div className="docs-page__example-box shadow--z2">
                                    <p>shadow--z2</p>
                                </div>
                                <div className="docs-page__example-box shadow--z3">
                                    <p>shadow--z3</p>
                                </div>
                                <div className="docs-page__example-box shadow--z4">
                                    <p>shadow--z4</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="docs-page__container-block--drop-shadow">
                    <h3 className="docs-page__h3">drop-shadow filter</h3>
                    <p className="docs-page__paragraph">
                        These helper classes utilize the <code>drop-shadow</code> filter. Use them exclusively to apply
                        a shadow to an element that doesn't correspond to its bounding box, but instead uses the
                        element's alpha mask, such as transparent PNG or SVG. For all other situations, it is
                        recommended to use the above classes, based on the <code>box-shadow</code> property.
                    </p>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>drop-shadow--z1</td>
                                    <td>{'filter: var(--drop-shadow-z1);'}</td>
                                </tr>
                                <tr>
                                    <td>drop-shadow--z2</td>
                                    <td>{'filter: var(--drop-shadow-z2);'}</td>
                                </tr>
                                <tr>
                                    <td>drop-shadow--z3</td>
                                    <td>{'filter: var(--drop-shadow-z3);'}</td>
                                </tr>
                                <tr>
                                    <td>drop-shadow--z4</td>
                                    <td>{'filter: var(--drop-shadow-z4);'}</td>
                                </tr>
                                <tr>
                                    <td>drop-shadow--none</td>
                                    <td>{'filter: var(--drop-shadow--none);'}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--drop-shadow">
                    <h4 className="docs-page__h4">Basic usage</h4>
                    <div className="docs-page__code-window docs-page__example-box">
                        <div className="p-4">
                            <p className="text-md font-light text-color-subdued mb-2">drop-shadow--z3</p>
                            <img className="drop-shadow--z3" width={300} src="./SD-logo.svg" />
                        </div>
                    </div>
                </div>
            </section>
        );
    }
}

export {ShadowUtilitiesDoc};
