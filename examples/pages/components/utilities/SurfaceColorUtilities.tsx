import * as React from 'react';

class SurfaceColorUtilitiesDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Surface Color</h2>
                <p className="docs-page__paragraph">Utility classes for controlling the background color of an element.</p>

                <div className="docs-page__container-block--surface-color-neutral">
                    <h3 className="docs-page__h3">Neutral</h3>
                    <p className="docs-page__paragraph">
                        Base surface colors for general UI backgrounds.
                    </p>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-base</td>
                                    <td>{'background-color: var(--color-surface-base) !important;'}</td>
                                    <td>
                                        <div className="surface-color-base p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-muted</td>
                                    <td>{'background-color: var(--color-surface-muted) !important;'}</td>
                                    <td>
                                        <div className="surface-color-muted p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-subdued</td>
                                    <td>{'background-color: var(--color-surface-subdued) !important;'}</td>
                                    <td>
                                        <div className="surface-color-subdued p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-faded</td>
                                    <td>{'background-color: var(--color-surface-faded) !important;'}</td>
                                    <td>
                                        <div className="surface-color-faded p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--surface-color-primary">
                    <h3 className="docs-page__h3">Primary</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-primary</td>
                                    <td>{'background-color: var(--color-primary-default);'}</td>
                                    <td>
                                        <div className="surface-color-primary p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-primary-translucent</td>
                                    <td>{'background-color: var(--color-primary-translucent-subtle);'}</td>
                                    <td>
                                        <div className="surface-color-primary-translucent p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--surface-color-success">
                    <h3 className="docs-page__h3">Success</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-success</td>
                                    <td>{'background-color: var(--color-success-default);'}</td>
                                    <td>
                                        <div className="surface-color-success p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-success-translucent</td>
                                    <td>{'background-color: var(--color-success-translucent-subtle);'}</td>
                                    <td>
                                        <div className="surface-color-success-translucent p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--surface-color-warning">
                    <h3 className="docs-page__h3">Warning</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-warning</td>
                                    <td>{'background-color: var(--color-warning-default);'}</td>
                                    <td>
                                        <div className="surface-color-warning p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-warning-translucent</td>
                                    <td>{'background-color: var(--color-warning-translucent-subtle);'}</td>
                                    <td>
                                        <div className="surface-color-warning-translucent p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--surface-color-alert">
                    <h3 className="docs-page__h3">Alert</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-alert</td>
                                    <td>{'background-color: var(--color-alert-default);'}</td>
                                    <td>
                                        <div className="surface-color-alert p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-alert-translucent</td>
                                    <td>{'background-color: var(--color-alert-translucent-subtle);'}</td>
                                    <td>
                                        <div className="surface-color-alert-translucent p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--surface-color-highlight">
                    <h3 className="docs-page__h3">Highlight</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-highlight</td>
                                    <td>{'background-color: var(--color-highlight-default);'}</td>
                                    <td>
                                        <div className="surface-color-highlight p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-highlight-translucent</td>
                                    <td>{'background-color: var(--color-highlight-translucent-subtle);'}</td>
                                    <td>
                                        <div className="surface-color-highlight-translucent p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="docs-page__container-block--surface-color-info">
                    <h3 className="docs-page__h3">Info</h3>
                    <div className="utilities-table__container">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>surface-color-info</td>
                                    <td>{'background-color: var(--color-info-default);'}</td>
                                    <td>
                                        <div className="surface-color-info p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>surface-color-info-translucent</td>
                                    <td>{'background-color: var(--color-info-translucent-subtle);'}</td>
                                    <td>
                                        <div className="surface-color-info-translucent p-3 shadow--z1 radius-md"></div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        );
    }
}

export {SurfaceColorUtilitiesDoc};
