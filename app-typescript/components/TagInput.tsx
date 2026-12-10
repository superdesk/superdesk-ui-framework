import * as React from 'react';
import {Chips} from '@superdesk/primereact/chips';
import {InputWrapper} from './Form';
import nextId from 'react-id-generator';
import {IInputWrapper} from './Form/InputWrapper';
import {SelectPreview} from './SelectPreview';

interface IProps extends IInputWrapper {
    // Callers may pass null or undefined for "no tags" (e.g. an article without keywords)
    value: Array<string> | null | undefined;
    onChange(value: Array<string>): void;
    placeholder?: string;
}

export class TagInput extends React.Component<IProps> {
    private htmlId: string = nextId();

    render() {
        const {onChange, placeholder} = this.props;

        // Chips defaults a missing value to null, then reads `prevProps.value.length` on update
        // and crashes when the first tag is added. Always hand it an array.
        const value = this.props.value ?? [];
        const locked = this.props.disabled === true || this.props.readonly === true;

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
                readonly={this.props.readonly}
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
                        ${this.props.readonly ? ' tags-input--readonly' : ''}`}
                    allowDuplicate={false}
                    separator=","
                    onChange={(event) => onChange(event.value)}
                    value={value}
                    placeholder={locked ? undefined : placeholder}
                    // Chips has no read-only mode: `disabled` drops the input and the remove icons,
                    // and `.tags-input--readonly` undoes the dimming it adds.
                    disabled={locked}
                />
            </InputWrapper>
        );
    }
}
