import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children: React.ReactNode;
    className?: string;
    weight?: 'normal' | 'medium' | 'strong';
    style?: 'normal' | 'italic';
    align?: 'start' | 'end' | 'center' | 'justify';
    fontStyle?: 'sans' | 'serif';
    color?: 'default' | 'muted' | 'subdued'; // defaults to 'default'
    type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export class Heading extends React.PureComponent<IProps> {
    render() {
        const weightClass: Record<string, string> = {normal: 'font-normal', medium: 'font-medium', strong: 'font-bold'};
        const alignClass: Record<string, string> = {end: 'text-end', center: 'text-center', justify: 'text-justify'};
        const colorClass: Record<string, string> = {muted: 'text-color-muted', subdued: 'text-color-subdued'};

        let classes = classNames(
            'sd-heading',
            {
                'italic': this.props.style === 'italic',
                [weightClass[this.props.weight!] ?? '']: !!this.props.weight,
                'text-start': this.props.align === undefined,
                [alignClass[this.props.align!] ?? '']: this.props.align && this.props.align !== 'start',
                'font-primary': this.props.fontStyle === undefined,
                'font-secondary': this.props.fontStyle === 'serif',
                [`sd-heading--${this.props.type}`]: this.props.type,
                [colorClass[this.props.color!] ?? '']: this.props.color && this.props.color !== 'default',
            },
            this.props.className,
        );
        switch (this.props.type) {
            case 'h1':
                return <h1 className={classes}>{this.props.children}</h1>;
            case 'h2':
                return <h2 className={classes}>{this.props.children}</h2>;
            case 'h3':
                return <h3 className={classes}>{this.props.children}</h3>;
            case 'h4':
                return <h4 className={classes}>{this.props.children}</h4>;
            case 'h5':
                return <h5 className={classes}>{this.props.children}</h5>;
            case 'h6':
                return <h6 className={classes}>{this.props.children}</h6>;
        }
    }
}
