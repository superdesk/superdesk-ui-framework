import * as React from 'react';
import * as Markup from '../../js/react';
import {Icon, Prop, PropsList, SearchBar} from '../../../app-typescript';
import {useCopyToClipboard} from '../../utils/useCopyToClipboard';
import * as iconFont from '../../../app/styles/_icon-font.scss';

export default function IconFontDoc() {
    const [query, setQuery] = React.useState('');
    const [copiedValue, copy] = useCopyToClipboard();

    const allIcons = iconFont.icon.split(', ');
    const icons = allIcons
        .filter((icon) => !query || icon.includes(query))
        .map((icon) => (
            <li key={icon} className={copiedValue === icon ? 'is-copied' : undefined} onClick={() => copy(icon)}>
                <span className="docs-page__icon-font-list-info">Click to copy name</span>
                <Icon name={icon} />
                <span className="docs-page__icon-font-list-name">{copiedValue === icon ? 'Copied!' : icon}</span>
            </li>
        ));

    return (
        <section className="docs-page__container">
            <h2 className="docs-page__h2 docs-page__text-align--center">Icon font</h2>
            <Markup.ReactMarkupCodePreview>
                {`
                    <Icon name="photo" />
                `}
            </Markup.ReactMarkupCodePreview>
            <div className="docs-page__icon-font-search">
                <SearchBar
                    boxed={true}
                    placeholder="Search icons..."
                    searchOptions={{searchOnType: true, searchDelay: 200}}
                    onSubmit={setQuery}
                />
            </div>
            <ul className="docs-page__icon-font-list">{icons}</ul>

            <h3 className="docs-page__h3">Props</h3>
            <PropsList>
                <Prop name="name" isRequired={false} type="string" default="/" description="Icon name value." />
                <Prop
                    name="type"
                    isRequired={false}
                    type="default | primary | success | warning | alert | highlight | sd-green"
                    default="default"
                    description="Default + semantic colour variations (e.g. primary, success etc.)"
                />
                <Prop
                    name="size"
                    isRequired={false}
                    type="small | big"
                    default="small"
                    description="Specifies a small or big size of Icon."
                />
            </PropsList>
        </section>
    );
}
