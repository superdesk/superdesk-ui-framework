import * as React from 'react';
import {Dropdown} from '../Dropdown';
import type {IMenuElement} from '../Dropdown';
import {IconV2} from '../IconV2';

export interface IAssistantModel {
    id: string;
    label: string;
    /** One line on what the model is good for — that is what people pick on. */
    hint?: string;
}

export interface IAssistantProvider {
    id: string;
    label: string;
    /** IconV2 sprite name. */
    iconV2?: string;
    models: Array<IAssistantModel>;
}

interface IProps {
    providers: Array<IAssistantProvider>;
    /** Id of the selected model. */
    value: string;
    onChange(modelId: string): void;
    /**
     * The menu is portaled out of the panel, so it has to be told which theme to paint. Defaults to
     * dark, matching the assistant panel.
     */
    theme?: 'light' | 'dark';
    'data-test-id'?: string;
}

function findProvider(providers: Array<IAssistantProvider>, modelId: string): IAssistantProvider | undefined {
    return providers.find((provider) => provider.models.some((model) => model.id === modelId));
}

function findModel(providers: Array<IAssistantProvider>, modelId: string): IAssistantModel | undefined {
    return findProvider(providers, modelId)?.models.find((model) => model.id === modelId);
}

/**
 * Provider and model in a single grouped menu rather than two dependent selects — at panel
 * width, repopulating a second control after every provider change costs more than it buys.
 */
export function AiAssistantModelPicker(props: IProps) {
    const provider = findProvider(props.providers, props.value);
    const model = findModel(props.providers, props.value);

    const items: Array<IMenuElement> = props.providers.map((providerItem) => ({
        type: 'group' as const,
        label: providerItem.label,
        items: providerItem.models.map((modelItem) => ({
            label: (
                <span>
                    {modelItem.label}
                    {modelItem.hint != null ? <span className="ai-assistant__model-hint">{modelItem.hint}</span> : null}
                </span>
            ),
            active: modelItem.id === props.value,
            onSelect: () => props.onChange(modelItem.id),
        })),
    }));

    return (
        <Dropdown items={items} align="left" theme={props.theme ?? 'dark'}>
            <button
                type="button"
                className="ai-assistant__model-picker"
                aria-label={`Model: ${model?.label ?? 'none selected'}`}
                data-test-id={props['data-test-id']}
            >
                {provider?.iconV2 != null ? <IconV2 name={provider.iconV2} size="x-small" /> : null}
                <span className="ai-assistant__model-picker-label">{model?.label ?? 'Select a model'}</span>
                <IconV2 name="chevron-down" size="x-small" />
            </button>
        </Dropdown>
    );
}
