import * as React from 'react';
import classNames from 'classnames';
import {DragHandleDots} from './DragHandleDots';

// Unknown props go to the root `<div>`, so it can take a sortable list's handle props.
interface IProps extends React.HTMLAttributes<HTMLDivElement> {
    blank?: boolean;
    dotRows?: '4' | '5' | '6' | '7' | '8' | '10' | 'fill'; // 'fill' takes the full height the handle is given
    dotsInRow?: '2' | '3' | '4' | '5';
    dotColor?: 'light' | 'dark'; // The default is the theme text color, this is an explicit override.
    className?: string;
}

const dotSize = 4; // Size of the single dot image (OneDot.svg) that gets repeated and forms the dotted pattern.

export class DragHandle extends React.PureComponent<IProps> {
    render() {
        const {blank, dotRows, dotsInRow, dotColor, className, ...rest} = this.props;
        const classes = classNames(
            'drag-handle-wrapper',
            {
                [`drag-handle-wrapper--boxed`]: !blank,
                'drag-handle-wrapper--blank': blank,
                'drag-handle-wrapper--fill': dotRows === 'fill',
            },
            className,
        );

        const calcSize = (numberOfDots: string) => {
            return Number(numberOfDots) * dotSize - dotSize / 2;
        };

        return (
            <div {...rest} className={classes}>
                <DragHandleDots
                    style={{
                        width: calcSize(dotsInRow ?? '2'),
                        height: dotRows === 'fill' ? undefined : calcSize(dotRows ?? '4'),
                    }}
                    color={dotColor}
                />
            </div>
        );
    }
}
