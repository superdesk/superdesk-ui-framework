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
    fontStyle?: 'sans' | 'serif';
    noMargin?: boolean;
}

export class Text extends React.PureComponent<IProps> {
    render() {
        const weightClass: Record<string, string> = {
            light: 'font-light',
            normal: 'font-normal',
            medium: 'font-medium',
            strong: 'font-bold',
        };
        const alignClass: Record<string, string> = {end: 'text-end', center: 'text-center', justify: 'text-justify'};
        const sizeClass: Record<string, string> = {'x-small': 'text-xs', medium: 'text-md', large: 'text-lg'};
        const colorClass: Record<string, string> = {muted: 'text-color-muted', subdued: 'text-color-subdued'};

        let classes = classNames(
            'sd-text',
            {
                italic: this.props.style === 'italic',
                'font-normal': this.props.weight === undefined,
                [weightClass[this.props.weight!] ?? '']: !!this.props.weight,
                'text-start': this.props.align === undefined,
                [alignClass[this.props.align!] ?? '']: this.props.align && this.props.align !== 'start',
                [sizeClass[this.props.size!] ?? '']: this.props.size && this.props.size !== 'small',
                'font-primary': this.props.fontStyle === undefined,
                'font-secondary': this.props.fontStyle === 'serif',
                [colorClass[this.props.color!] ?? '']: this.props.color && this.props.color !== 'default',
            },
            this.props.className,
        );

        const styles: React.CSSProperties = {};

        if (this.props.noMargin === true) {
            styles.margin = 0;
        }

        return (
            <p className={classes} style={styles}>
                {this.props.children}
            </p>
        );
    }
}
