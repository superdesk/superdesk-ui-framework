import * as React from 'react';
import classNames from 'classnames';
import {Icon} from '../Icon';
import {IconV2} from '../IconV2';

interface IPropsAvatarWrapper {
    size?: 'x-small' | 'small' | 'medium' | 'large' | 'x-large' | 'xx-large'; // defaults to medium
    statusIndicator?: {
        status: 'online' | 'offline';
        tooltipText?: string;
    };
    administratorIndicator?: {
        enabled: boolean;
        tooltipText?: string;
    };
    children: React.ReactNode;
    'data-test-id'?: string;
    noAvatarPlaceholderColor?: 'subtle' | 'strong'; // defaults to strong; only applies to placeholder image
    icon?: {
        name: string;
        color?: string;
    };
    /** Rendered inside the `icon` badge; ignored when there is no `icon`. */
    statusDot?: {
        color?: string;
    };
}

/**
 * @deprecated use AvatarV2
 */
export class AvatarWrapper extends React.PureComponent<IPropsAvatarWrapper> {
    render() {
        const {icon} = this.props;
        const {statusDot} = this.props;

        return (
            <span
                className={classNames('sd-avatar', {
                    'sd-avatar--x-small': this.props.size === 'x-small',
                    'sd-avatar--small': this.props.size === 'small',
                    'sd-avatar--medium': this.props.size === 'medium' || this.props.size == null,
                    'sd-avatar--large': this.props.size === 'large',
                    'sd-avatar--x-large': this.props.size === 'x-large',
                    'sd-avatar--xx-large': this.props.size === 'xx-large',
                    'sd-avatar--indicator-status--online': this.props.statusIndicator?.status === 'online',
                    'sd-avatar--indicator-status--offline': this.props.statusIndicator?.status === 'offline',
                    'sd-avatar--empty-light': this.props.noAvatarPlaceholderColor === 'subtle',
                })}
                data-test-id={this.props['data-test-id']}
                title={this.props.statusIndicator != null ? this.props.statusIndicator.tooltipText : ''}
            >
                {this.props.children}

                {this.props.administratorIndicator?.enabled === true ? (
                    <span className="sd-avatar--indicator-admin" title={this.props.administratorIndicator.tooltipText}>
                        <IconV2 name="settings" />
                    </span>
                ) : null}

                {icon != null && (
                    <span style={{backgroundColor: icon.color}} className="sd-avatar__icon">
                        <Icon name={icon.name} />
                        {statusDot != null && (
                            <span style={{backgroundColor: statusDot.color}} className="sd-avatar__coverage-state" />
                        )}
                    </span>
                )}
            </span>
        );
    }
}
