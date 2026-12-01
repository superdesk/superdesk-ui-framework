import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children?: React.ReactNode;
    density?: 'compact' | 'comfortable' | 'loose'; // defaults to 'compact'
    border?: boolean;
    borderTop?: boolean; // defaults to true; only applies with `border`
    borderBottom?: boolean; // defaults to true; only applies with `border`
    paddingBottom?: boolean; // defaults to true
    width?: 'none' | 'x-small' | 'small' | 'medium' | 'large'; // defaults to 'none'
    className?: string;
    id?: string;
}

// Unknown props, such as `data-test-id`, go to the `<li>`.
interface IPropsItem extends React.HTMLAttributes<HTMLLIElement> {
    children?: React.ReactNode;
    stacked?: boolean;
    justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between'; // defaults to 'flex-start'
    gap?: 'none' | 'small' | 'medium' | 'large'; // defaults to 'medium'
}

const SimpleListItem = ({children, stacked, justify = 'flex-start', gap, className, ...rest}: IPropsItem) => (
    <li
        {...rest}
        className={classNames(
            'simple-list__item',
            `simple-list__item--justify-${justify}`,
            {
                'simple-list__item--stacked': stacked,
                [`simple-list__item--gap-${gap}`]: gap != null,
            },
            className,
        )}
    >
        {children}
    </li>
);

const SimpleList = ({
    children,
    density = 'compact',
    border,
    borderTop = true,
    borderBottom = true,
    paddingBottom = true,
    width,
    className,
    id,
}: IProps) => (
    <ul
        className={classNames(
            'simple-list',
            `simple-list--${density}`,
            {
                'simple-list--dotted': border,
                'simple-list--no-border-t': border && !borderTop,
                'simple-list--no-border-b': border && !borderBottom,
                'simple-list--no-padding-b': !paddingBottom,
                [`simple-list--fixedW-${width}`]: width != null && width !== 'none',
            },
            className,
        )}
        id={id}
    >
        {children}
    </ul>
);

export {SimpleList, SimpleListItem};
