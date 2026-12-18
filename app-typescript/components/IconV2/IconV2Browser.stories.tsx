import React from 'react';
import {IconV2} from './IconV2';
import {spriteContent} from './sprite';
import {SearchBar} from '../../../app-typescript';

export default {
    title: 'Components/Basic Components/IconV2/Icon Browser',
    parameters: {
        controls: {disable: true},
        layout: 'fullscreen',
    },
};

const iconNames = Array.from(spriteContent.matchAll(/id="icon-([^"]+)"/g)).map((m) => m[1]);

type Copied = {iconName: string; field: 'name' | 'jsx'} | null;

export const IconBrowser = {
    render: () => {
        const [query, setQuery] = React.useState('');
        const [copied, setCopied] = React.useState<Copied>(null);

        const filtered = query ? iconNames.filter((n) => n.includes(query.toLowerCase())) : iconNames;

        function copy(text: string, iconName: string, field: 'name' | 'jsx') {
            navigator.clipboard.writeText(text).then(() => {
                setCopied({iconName, field});
                setTimeout(() => setCopied(null), 1500);
            });
        }

        return (
            <div className="sd-stories-icon-browser p-3 d-flex flex-col gap-2">
                <SearchBar
                    boxed={true}
                    placeholder={`Search ${iconNames.length} icons…`}
                    searchOptions={{searchOnType: true, searchDelay: 200}}
                    onSubmit={setQuery}
                />
                {filtered.length === 0 && (
                    <p className="text-sm text-color-muted p-3">No icons match &ldquo;{query}&rdquo;</p>
                )}
                <div className="sd-stories-icon-browser__grid">
                    {filtered.map((name) => (
                        <div key={name} className="sd-stories-icon-browser__card">
                            <IconV2 name={name} size="medium" ariaLabel={name} />
                            <span className="sd-stories-icon-browser__name">{name}</span>
                            <div className="sd-stories-icon-browser__actions">
                                <span className="text-2xs text-color-muted text-uppercase text-center font-semibold">
                                    Copy:
                                </span>
                                <button
                                    className={[
                                        'btn btn--hollow btn--tertiary btn--small',
                                        copied?.iconName === name && copied.field === 'name' ? 'is-copied' : '',
                                    ].join(' ')}
                                    onClick={() => copy(name, name, 'name')}
                                >
                                    {copied?.iconName === name && copied.field === 'name' ? 'Copied!' : 'name'}
                                </button>
                                <button
                                    className={[
                                        'btn btn--hollow btn--tertiary btn--small',
                                        copied?.iconName === name && copied.field === 'jsx' ? 'is-copied' : '',
                                    ].join(' ')}
                                    onClick={() => copy(`<IconV2 name="${name}" />`, name, 'jsx')}
                                >
                                    {copied?.iconName === name && copied.field === 'jsx' ? 'Copied!' : 'JSX'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    },
};
