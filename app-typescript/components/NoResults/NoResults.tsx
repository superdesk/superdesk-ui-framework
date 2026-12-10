import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    text: string;

    // a hint on what to try next, e.g. another search term
    description?: string;

    size?: 'small' | 'medium' | 'large'; // defaults to 'small'
    align?: 'start' | 'center'; // defaults to 'center'
}

/**
 * A one-line message for a list or search that returned nothing. Use `EmptyState` instead where
 * nothing exists yet; this stays quiet so a search that matches nothing does not replace the
 * list with an illustration.
 *
 * `role="status"` lets screen readers announce the message when a search empties the list.
 */
export class NoResults extends React.PureComponent<IProps> {
    render() {
        const {text, description} = this.props;
        const size = this.props.size ?? 'small';
        const align = this.props.align ?? 'center';

        return (
            <div
                className={classNames('no-results', `no-results--${size}`, `no-results--align-${align}`)}
                role="status"
            >
                <p className="no-results__text">{text}</p>

                {description == null ? null : <p className="no-results__description">{description}</p>}
            </div>
        );
    }
}
