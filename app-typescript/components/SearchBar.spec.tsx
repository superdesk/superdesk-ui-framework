import {describe, it} from 'mocha';
import * as assert from 'assert';
import {mount} from 'enzyme';
import * as React from 'react';
import {SearchBar, ISearchBarHandle} from './SearchBar';

const noop = () => undefined;

function getInputValue(wrapper: any): string {
    return wrapper.find('input.sd-searchbar__input').getDOMNode().value;
}

function type(wrapper: any, value: string): void {
    wrapper.find('input.sd-searchbar__input').simulate('change', {target: {value}});
}

describe('SearchBar', () => {
    it('shows the initial value it is given', () => {
        const wrapper = mount(<SearchBar placeholder="Search" value="budget" onSubmit={noop} />);

        assert.strictEqual(getInputValue(wrapper), 'budget');
    });

    it('adopts a value changed from the outside', () => {
        const wrapper = mount(<SearchBar placeholder="Search" value="budget" onSubmit={noop} />);

        wrapper.setProps({value: ''});
        wrapper.update();

        assert.strictEqual(getInputValue(wrapper), '');
    });

    it('keeps what the user typed when the parent re-renders with an unchanged value', () => {
        const wrapper = mount(<SearchBar placeholder="Search" value="budget" onSubmit={noop} />);

        type(wrapper, 'budgetary');
        wrapper.setProps({value: 'budget'});
        wrapper.update();

        assert.strictEqual(getInputValue(wrapper), 'budgetary');
    });

    it('owns the value entirely when none is given', () => {
        const wrapper = mount(<SearchBar placeholder="Search" onSubmit={noop} />);

        type(wrapper, 'budget');
        wrapper.setProps({placeholder: 'Search again'});
        wrapper.update();

        assert.strictEqual(getInputValue(wrapper), 'budget');
    });

    it('submits a term shorter than the type-ahead minimum when Enter is pressed', () => {
        const submitted: Array<string> = [];
        const wrapper = mount(
            <SearchBar
                placeholder="Search"
                searchOptions={{searchOnType: true, searchDelay: 300}}
                onSubmit={(value) => submitted.push(value)}
            />,
        );

        type(wrapper, 'ap');
        wrapper.find('input.sd-searchbar__input').simulate('keypress', {key: 'Enter'});

        assert.deepStrictEqual(submitted, ['ap']);
    });

    it('focuses the input through the ref, repeatedly', () => {
        const ref = React.createRef<ISearchBarHandle>();
        const wrapper = mount(<SearchBar ref={ref} placeholder="Search" onSubmit={noop} />, {
            attachTo: document.body.appendChild(document.createElement('div')),
        });
        const input = wrapper.find('input.sd-searchbar__input').getDOMNode();

        ref.current?.focus();
        assert.strictEqual(document.activeElement, input);

        (document.activeElement as HTMLElement).blur();
        ref.current?.focus();
        assert.strictEqual(document.activeElement, input);

        wrapper.detach();
    });

    it('gives each bar its own input id, and labels it', () => {
        const wrapper = mount(
            <div>
                <SearchBar placeholder="One" onSubmit={noop} />
                <SearchBar placeholder="Two" onSubmit={noop} />
            </div>,
        );
        const ids = wrapper.find('input.sd-searchbar__input').map((input) => input.prop('id'));
        const labelTargets = wrapper.find('label.sd-searchbar__icon').map((label) => label.prop('htmlFor'));

        assert.strictEqual(ids.length, 2);
        assert.notStrictEqual(ids[0], ids[1], 'two bars on a page must not share an input id');
        assert.deepStrictEqual(labelTargets, ids, 'each icon must label its own input');
    });

    it('searches through the ref regardless of term length', () => {
        const submitted: Array<string> = [];
        const ref = React.createRef<ISearchBarHandle>();
        const wrapper = mount(<SearchBar ref={ref} placeholder="Search" onSubmit={(value) => submitted.push(value)} />);

        type(wrapper, 'ap');
        ref.current?.search();

        assert.deepStrictEqual(submitted, ['ap']);
    });

    it('gives the icon-only clear and search buttons accessible names', () => {
        const wrapper = mount(<SearchBar placeholder="Search" value="budget" onSubmit={noop} />);

        assert.strictEqual(wrapper.find('button.sd-searchbar__cancel').prop('aria-label'), 'Clear');
        assert.strictEqual(wrapper.find('button').last().prop('aria-label'), 'Search');
    });
});
