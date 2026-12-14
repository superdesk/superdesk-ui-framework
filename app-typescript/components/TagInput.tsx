import * as React from 'react';
import {Chips} from '@superdesk/primereact/chips';
import {InputWrapper} from './Form';
import nextId from 'react-id-generator';
import {IInputWrapper} from './Form/InputWrapper';
import {SelectPreview} from './SelectPreview';

interface IProps extends IInputWrapper {
    value: Array<string> | null | undefined;
    onChange(value: Array<string>): void;
    placeholder?: string;
}

export class TagInput extends React.Component<IProps> {
    private htmlId: string = nextId();

    render() {
        const {onChange, placeholder} = this.props;

        // Chips crashes when its value goes from null to the first tag
        const value = this.props.value ?? [];
        const locked = this.props.disabled === true || this.props.readOnly === true;

        if (this.props.preview) {
            return <SelectPreview kind={{mode: 'multi-select'}} items={value} getLabel={(item) => item} />;
        }

        return (
            <InputWrapper
                label={this.props.label}
                error={this.props.error}
                invalid={this.props.error != null}
                required={this.props.required}
                disabled={this.props.disabled}
                readOnly={this.props.readOnly}
                info={this.props.info}
                inlineLabel={this.props.inlineLabel}
                labelHidden={this.props.labelHidden}
                htmlId={this.htmlId}
                tabindex={this.props.tabindex}
                inputWrapper={this.props.inputWrapper}
            >
                <Chips
                    className={`
                        tags-input--multi-select sd-input__input
                        ${locked ? ' tags-input__padding-disabled' : ''}
                        ${this.props.readOnly ? ' tags-input--readonly' : ''}`}
                    allowDuplicate={false}
                    separator=","
                    onChange={(event) => onChange(event.value)}
                    value={value}
                    placeholder={locked ? undefined : placeholder}
                    // Chips has no read-only mode; `.tags-input--readonly` undoes the dimming
                    disabled={locked}
                />
            </InputWrapper>
        );
    }
}
