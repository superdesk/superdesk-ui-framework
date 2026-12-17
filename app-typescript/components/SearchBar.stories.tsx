import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {SearchBar, ISearchBarHandle} from './SearchBar';
import {SubNav} from './SubNav';
import {ButtonGroup} from './ButtonGroup';
import {Button} from './Button';
import {NavButton} from './NavButton';

const noop = () => undefined;

const meta = {
    title: 'Components/Navigation/SearchBar',
    component: SearchBar,
    parameters: {
        storyWrapper: 'sd-stories-max-w-md d-flex flex-col gap-2',
        docs: {
            description: {
                component:
                    'Search input that reports its term through `onSubmit`: on Enter, on the search button, ' +
                    'or while typing with `searchOptions`. Flat by default, for use inside a `SubNav`; ' +
                    '`boxed` for use on its own.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        placeholder: {control: 'text'},
        boxed: {
            control: 'boolean',
            description: 'Boxed look, for use outside a `SubNav`.',
            table: {defaultValue: {summary: 'false'}},
        },
        hideSearchButton: {
            control: 'boolean',
            description: 'Hides the button that appears once there is text. Enter still searches.',
            table: {defaultValue: {summary: 'false'}},
        },
        value: {
            control: 'text',
            description:
                'Text in the input. A new value replaces what is typed; leave it out to let the bar own ' + 'its text.',
        },
        type: {
            control: 'select',
            options: ['expanded', 'collapsed'],
            description: 'No styles target either value at the moment, so both look the same.',
            table: {defaultValue: {summary: 'expanded'}},
        },
        searchOptions: {
            control: 'object',
            description:
                '`searchOnType` searches while typing, `searchDelay` ms after the last key (default 300), ' +
                'once the term has `minLength` characters (default 3) or is cleared.',
        },
        className: {control: 'text', description: 'For spacing the bar in its layout.'},
        children: {control: false, description: 'Rendered before the search icon.'},
        onSubmit: {description: 'Called with the term, or with an empty string when the bar is cleared.'},
    },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderStory = Omit<Story, 'args'> & Partial<Pick<Story, 'args'>>;

export const Playground: Story = {
    args: {
        placeholder: 'Search',
        boxed: true,
        hideSearchButton: false,
        onSubmit: noop,
    },
};

export const InSubNav = {
    render: () => (
        <SubNav color="faded">
            <ButtonGroup align="start" spaces="no-space">
                <NavButton icon="filter-large" text="Filters" onClick={noop} />
            </ButtonGroup>
            <SearchBar placeholder="Search media" onSubmit={noop} />
            <ButtonGroup align="end" padded>
                <Button text="New" type="primary" onClick={noop} />
            </ButtonGroup>
        </SubNav>
    ),
    parameters: {
        controls: {disable: true},
        docs: {description: {story: 'Flat, filling the space between the other bar items.'}},
    },
} satisfies RenderStory;

export const Submitting = {
    render: function Render() {
        const [term, setTerm] = React.useState('');

        return (
            <>
                <SearchBar placeholder="Type and press Enter" boxed onSubmit={setTerm} />
                <span className="text-color-muted">Searched for: {term || 'nothing'}</span>
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'Press Enter or the arrow button to search. The clear button empties the bar and ' +
                    'searches for an empty string.',
            },
        },
    },
} satisfies RenderStory;

export const SearchWhileTyping = {
    render: function Render() {
        const [term, setTerm] = React.useState('');

        return (
            <>
                <SearchBar
                    placeholder="Type at least 3 characters"
                    boxed
                    searchOptions={{searchOnType: true, searchDelay: 500, minLength: 3}}
                    onSubmit={setTerm}
                />
                <span className="text-color-muted">Searched for: {term || 'nothing'}</span>
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'With `searchOptions`, the bar searches 500ms after the last key once there are 3 ' +
                    'characters. The search button is hidden; Enter still searches straight away.',
            },
        },
    },
} satisfies RenderStory;

export const ExternalTrigger = {
    render: function Render() {
        const ref = React.useRef<ISearchBarHandle>(null);
        const [term, setTerm] = React.useState('');

        return (
            <>
                <SearchBar ref={ref} placeholder="Search" boxed hideSearchButton onSubmit={setTerm} />
                <ButtonGroup align="start">
                    <Button text="Focus" onClick={() => ref.current?.focus()} />
                    <Button text="Search" type="primary" onClick={() => ref.current?.search()} />
                </ButtonGroup>
                <span className="text-color-muted">Searched for: {term || 'nothing'}</span>
            </>
        );
    },
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story:
                    'A `ref` gets `focus()` and `search()`, so controls outside the bar can drive it. ' +
                    'Here the built-in button is hidden with `hideSearchButton`.',
            },
        },
    },
} satisfies RenderStory;
