import * as React from 'react';

class TextColorUtilitiesDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Text Color</h2>

                <div className="docs-page__container-block--text-color">
                    <div className="utilities-table__container utilities-table__container--no-height">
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
                                    <td>text-color-default</td>
                                    <td>{'color: var(--color-text-default) !important'}</td>
                                    <td>
                                        <span className="text-color-default">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-muted</td>
                                    <td>{'color: var(--color-text-muted) !important;'}</td>
                                    <td>
                                        <span className="text-color-muted">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-subdued</td>
                                    <td>{'color: var(--color-text-subdued) !important;'}</td>
                                    <td>
                                        <span className="text-color-subdued">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-inverse</td>
                                    <td>{'color: var(--color-text-inverse) !important;'}</td>
                                    <td style={{backgroundColor: 'var(--color-text-subdued)'}}>
                                        <span className="text-color-inverse">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-on-dark</td>
                                    <td>{'color: var(--color-text-ondark) !important;'}</td>
                                    <td style={{backgroundColor: 'var(--color-surface-dark)'}}>
                                        <span className="text-color-on-dark">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-on-light</td>
                                    <td>{'color: var(--color-text-onlight) !important;'}</td>
                                    <td style={{backgroundColor: 'var(--buoyant-grey-050)'}}>
                                        <span className="text-color-on-light">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-primary</td>
                                    <td>{'color: var(--color-primary-text) !important;'}</td>
                                    <td>
                                        <span className="text-color-primary">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-success</td>
                                    <td>{'color: var(--color-success-text) !important;'}</td>
                                    <td>
                                        <span className="text-color-success">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-warning</td>
                                    <td>{'color: var(--color-warning-text) !important;'}</td>
                                    <td>
                                        <span className="text-color-warning">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-alert</td>
                                    <td>{'color: var(--color-alert-text) !important;'}</td>
                                    <td>
                                        <span className="text-color-alert">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-highlight</td>
                                    <td>{'color: var(--color-highlight-text) !important;'}</td>
                                    <td>
                                        <span className="text-color-highlight">Aa</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>text-color-info</td>
                                    <td>{'color: var(--color-info-text) !important;'}</td>
                                    <td>
                                        <span className="text-color-info">Aa</span>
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

export {TextColorUtilitiesDoc};
