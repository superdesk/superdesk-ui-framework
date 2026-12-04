import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children?: React.ReactNode;
    className?: string;
    padding?: 'small' | 'medium' | 'large' | 'none';
}

export class MainPanel extends React.PureComponent<IProps> {
    render() {
        let classes = classNames(
            'sd-main-content-grid__content',
            {
                'p-2': !this.props.padding || this.props.padding === 'small',
                'p-3': this.props.padding === 'medium',
                'p-4': this.props.padding === 'large',
                'p-0': this.props.padding === 'none',
            },
            this.props.className,
        );
        return <div className={classes}>{this.props.children}</div>;
    }
}
