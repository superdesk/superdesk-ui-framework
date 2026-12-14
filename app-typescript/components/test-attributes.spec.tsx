import {describe, it} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {Alert} from './Alert';
import {Dropdown} from './Dropdown';
import {Switch} from './Switch';
import {BoxedList, BoxedListContentRow, BoxedListItem} from './Lists/BoxedList';
import {EmptyState} from './EmptyState';
import {IconButton} from './IconButton';
import {Label} from './Label';
import {SearchBar} from './SearchBar';
import {Tag} from './Tag';

const noop = () => undefined;

function getRootAttributes(wrapper: ReactWrapper) {
    const root = wrapper.getDOMNode();

    return [root.getAttribute('data-test-id'), root.getAttribute('data-test-value')];
}

describe('data-test-id and data-test-value', () => {
    it('are set on the root element of Alert', () => {
        const wrapper = mount(
            <Alert data-test-id="warning" data-test-value="no-default-model">
                Text
            </Alert>,
        );

        assert.deepStrictEqual(getRootAttributes(wrapper), ['warning', 'no-default-model']);
    });

    it('are set on the root element of Dropdown', () => {
        const wrapper = mount(
            <Dropdown items={[]} data-test-id="create" data-test-value="suggestion">
                <button>Create</button>
            </Dropdown>,
        );

        assert.deepStrictEqual(getRootAttributes(wrapper), ['create', 'suggestion']);
    });

    it('are set on the root element of Switch, with a visible or a hidden label', () => {
        const visible = mount(
            <Switch label={{content: 'Active'}} value onChange={noop} data-test-id="active" data-test-value="on" />,
        );
        const hidden = mount(
            <Switch
                label={{content: 'Active', hidden: true}}
                value
                onChange={noop}
                data-test-id="active"
                data-test-value="on"
            />,
        );

        assert.deepStrictEqual(getRootAttributes(visible), ['active', 'on']);
        // With a hidden label the wrapper sits inside a tooltip, so it is not the root
        const wrapper = hidden.find('.sd-switch__wrapper').getDOMNode();

        assert.deepStrictEqual(
            [wrapper.getAttribute('data-test-id'), wrapper.getAttribute('data-test-value')],
            ['active', 'on'],
        );
    });

    it('are set on the root elements of BoxedList and BoxedListItem', () => {
        const wrapper = mount(
            <BoxedList data-test-id="list">
                <BoxedListItem data-test-id="item" data-test-value="Headlines">
                    Headlines
                </BoxedListItem>
            </BoxedList>,
        );

        assert.deepStrictEqual(getRootAttributes(wrapper), ['list', null]);
        assert.strictEqual(wrapper.find('li').getDOMNode().getAttribute('data-test-value'), 'Headlines');
    });

    it('are set on the button of IconButton', () => {
        const wrapper = mount(
            <IconButton
                iconV2="x"
                ariaValue="Remove"
                onClick={noop}
                data-test-id="remove-file"
                data-test-value="a.txt"
            />,
        );
        const button = wrapper.find('button').getDOMNode();

        assert.deepStrictEqual(
            [button.getAttribute('data-test-id'), button.getAttribute('data-test-value')],
            ['remove-file', 'a.txt'],
        );
    });

    it('are set on the root element of Label, in every style, with and without a link', () => {
        (['filled', 'hollow', 'translucent'] as const).forEach((style) => {
            [undefined, '#'].forEach((link) => {
                const wrapper = mount(
                    <Label text="Draft" style={style} link={link} data-test-id="state" data-test-value="draft" />,
                );

                assert.deepStrictEqual(getRootAttributes(wrapper), ['state', 'draft']);
            });
        });
    });

    it('are set on the container of SearchBar', () => {
        const wrapper = mount(<SearchBar placeholder="Search" onSubmit={noop} data-test-id="search" />);

        assert.deepStrictEqual(getRootAttributes(wrapper), ['search', null]);
    });

    it('are set on Tag, with or without a label, and on its remove button', () => {
        [undefined, 'Subject'].forEach((label) => {
            const wrapper = mount(<Tag text="Sport" label={label} onClick={noop} data-test-id="tag" />);

            assert.strictEqual(wrapper.find('span.tag-label').getDOMNode().getAttribute('data-test-id'), 'tag');
            assert.strictEqual(wrapper.find('button').getDOMNode().getAttribute('data-test-id'), 'remove');
        });
    });
});

describe('layout props', () => {
    it('EmptyState shows its actions, and adds no wrapper without them', () => {
        const withActions = mount(<EmptyState title="Empty" actions={<button>Create</button>} />);

        assert.strictEqual(withActions.find('.content-state__actions button').text(), 'Create');

        [undefined, false].forEach((actions) => {
            const wrapper = mount(<EmptyState title="Empty" actions={actions} />);

            assert.strictEqual(wrapper.find('.content-state__actions').exists(), false);
        });
    });

    it('BoxedListContentRow keeps its own class next to the given one', () => {
        const wrapper = mount(<BoxedListContentRow className="gap-1">Row</BoxedListContentRow>);

        assert.strictEqual(wrapper.getDOMNode().className, 'boxed-list__item-content-row gap-1');
    });
});
