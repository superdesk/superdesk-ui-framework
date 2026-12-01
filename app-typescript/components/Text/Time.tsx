import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children: React.ReactNode;
    className?: string;
    weight?: 'light' | 'normal' | 'medium' | 'strong';
    style?: 'normal' | 'italic';
    align?: 'start' | 'end' | 'center' | 'justify';
    size?: 'x-small' | 'small' | 'medium' | 'large';
    color?: 'default' | 'muted' | 'subdued'; // defaults to 'default'
    datetime?: string;
}

export class Time extends React.PureComponent<IProps> {
    render() {
        const weightClass: Record<string, string> = {
            light: 'font-light',
            normal: 'font-normal',
            medium: 'font-medium',
            strong: 'font-bold',
        };
        const alignClass: Record<string, string> = {end: 'text-end', center: 'text-center', justify: 'text-justify'};
        const sizeClass: Record<string, string> = {small: 'text-sm', medium: 'text-md', large: 'text-lg'};
        const colorClass: Record<string, string> = {muted: 'text-color-muted', subdued: 'text-color-subdued'};

        let classes = classNames(
            'sd-time',
            {
                italic: this.props.style === 'italic',
                'font-normal': this.props.weight === undefined,
                [weightClass[this.props.weight!] ?? '']: !!this.props.weight,
                'text-start': this.props.align === undefined,
                [alignClass[this.props.align!] ?? '']: this.props.align && this.props.align !== 'start',
                [sizeClass[this.props.size!] ?? '']: this.props.size && this.props.size !== 'x-small',
                [colorClass[this.props.color!] ?? '']: this.props.color && this.props.color !== 'default',
            },
            this.props.className,
        );

        return (
            <time dateTime={this.props.datetime} className={classes}>
                {this.props.children}
            </time>
        );
    }
}
