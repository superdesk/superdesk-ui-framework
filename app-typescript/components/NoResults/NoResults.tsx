import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    text: string;

    description?: string;

    size?: 'small' | 'medium' | 'large'; // defaults to 'small'
    align?: 'start' | 'center'; // defaults to 'center'
}

/** A short message for a list or search that matched nothing. Use `EmptyState` where nothing exists yet. */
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
