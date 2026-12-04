import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {AiAssistantComposer} from './AiAssistantComposer';

const noop = () => undefined;

describe('AiAssistantComposer', () => {
    let wrapper: ReactWrapper | null = null;

    afterEach(() => {
        wrapper?.unmount();
        wrapper = null;
    });

    function render(props: Partial<React.ComponentProps<typeof AiAssistantComposer>>, onSubmit: () => void) {
        return mount(<AiAssistantComposer value="Hello" onChange={noop} onSubmit={onSubmit} {...props} />);
    }

    it('submits on Enter', () => {
        let submitted = 0;
        wrapper = render({}, () => submitted++);

        wrapper.find('textarea').simulate('keydown', {key: 'Enter'});

        assert.strictEqual(submitted, 1);
    });

    it('does not submit on Enter while a response is streaming', () => {
        let submitted = 0;
        wrapper = render({busy: true}, () => submitted++);

        wrapper.find('textarea').simulate('keydown', {key: 'Enter'});

        assert.strictEqual(submitted, 0);
    });

    it('does not submit on Enter while an IME is composing', () => {
        let submitted = 0;
        wrapper = render({}, () => submitted++);

        wrapper.find('textarea').simulate('keydown', {key: 'Enter', nativeEvent: {isComposing: true}});

        assert.strictEqual(submitted, 0);
    });
});
