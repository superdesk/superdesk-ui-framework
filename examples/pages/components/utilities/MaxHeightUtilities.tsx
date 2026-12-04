import * as React from 'react';

class MaxHeightUtilitiesDoc extends React.Component {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">Max Height</h2>
                <p className="docs-page__paragraph">
                    Utility classes for controlling the maximum height of an element.
                </p>

                <div className="docs-page__container-block--max-height">
                    <div className="utilities-table__container utilities-table__container--no-height">
                        <table className="table utilities-table">
                            <thead>
                                <tr>
                                    <th>Class</th>
                                    <th>Properties</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>max-h-5</td>
                                    <td>
                                        {'max-height: 40px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 5 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-6</td>
                                    <td>
                                        {'max-height: 48px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 6 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-8</td>
                                    <td>
                                        {'max-height: 64px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 8 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-10</td>
                                    <td>
                                        {'max-height: 80px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 10 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-15</td>
                                    <td>
                                        {'max-height: 120px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 15 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-20</td>
                                    <td>
                                        {'max-height: 160px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 20 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-25</td>
                                    <td>
                                        {'max-height: 200px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 25 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-30</td>
                                    <td>
                                        {'max-height: 240px !important;'}{' '}
                                        <span className="doc-text--highlight">/* 30 × 8px */</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>max-h-full</td>
                                    <td>{'max-height: 100%;'}</td>
                                </tr>
                                <tr>
                                    <td>max-h-screen</td>
                                    <td>{'max-height: 100svh;'}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        );
    }
}

export {MaxHeightUtilitiesDoc};
