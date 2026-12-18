import * as React from 'react';
import classNames from 'classnames';

interface IProps {
    children: React.ReactNode;
    paddingBase: '0' | '1' | '2' | '3' | '4';
    paddingBlock?: React.CSSProperties['paddingBlock'];
    paddingBlockStart?: React.CSSProperties['paddingBlockStart'];
    paddingBlockEnd?: React.CSSProperties['paddingBlockEnd'];
    paddingInline?: React.CSSProperties['paddingInline'];
    paddingInlineStart?: React.CSSProperties['paddingInlineStart'];
    paddingInlineEnd?: React.CSSProperties['paddingInlineEnd'];
    style?: React.CSSProperties;
    'data-test-id'?: string;
}

/**
 * @deprecated Don't use in new code. Existing uses keep working while a replacement is decided.
 */
export class Card extends React.PureComponent<IProps> {
    render() {
        const {paddingBlock, paddingBlockStart, paddingBlockEnd, paddingInline, paddingInlineStart, paddingInlineEnd} =
            this.props;

        // Overrides take any CSS length, so they can't be classes.
        const overrides: React.CSSProperties = {
            paddingBlock,
            paddingBlockStart,
            paddingBlockEnd,
            paddingInline,
            paddingInlineStart,
            paddingInlineEnd,
            ...this.props.style,
        };
        const hasOverrides = Object.values(overrides).some((value) => value != null);

        return (
            <div
                className={classNames('sd-card-container', {
                    [`sd-card-container--padding-${this.props.paddingBase}`]: this.props.paddingBase != null,
                })}
                style={hasOverrides ? overrides : undefined}
                data-test-id={this.props['data-test-id']}
            >
                {this.props.children}
            </div>
        );
    }
}
