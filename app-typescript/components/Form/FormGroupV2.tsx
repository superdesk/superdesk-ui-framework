import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children: React.ReactNode;

    /**
     * Defaults to `false`.
     */
    inlineLabels?: boolean;

    rowLabel?: string;
    grid?: boolean;

    /**
     * Additional CSS class names to apply to the form group.
     */
    className?: string;

    'data-test-id'?: string;
}

export const FormGroupV2: React.FC<IProps> = React.memo((props) => {
    const {children, rowLabel, grid, className} = props;
    const testId = props['data-test-id'];

    const classes = classNames(
        'form-group',
        {
            'form-group--grid': grid,
        },
        className,
    );

    // On the outer element, so a test id covers the row label as well as the group.
    if (rowLabel) {
        return (
            <div className="form-group__wrapper" data-test-id={testId}>
                <label className="form-group__label">{rowLabel}</label>
                <div className={classes}>{children}</div>
            </div>
        );
    }

    return (
        <div className={classes} data-test-id={testId}>
            {children}
        </div>
    );
});
