import React from 'react';

// Static stand-ins for Superdesk's editor fields, used by the Theme Scopes story and the
// TestGround playground. They use Editor3's real class names so the framework's editor styles
// apply; utility classes stand in for the layout that stays in superdesk-client-core.
// The inline styles on the marks mirror what Draft.js renders from its custom style map.

export interface IEditorThemeOption {
    key: string;
    label: string;

    // `default` follows the global theme, so it sets no `data-theme`.
    dataTheme?: 'light-ui' | 'dark-ui';
}

export const EDITOR_THEMES: Array<IEditorThemeOption> = [
    {key: 'default', label: 'Default'},
    {key: 'light', label: 'Light', dataTheme: 'light-ui'},
    {key: 'dark', label: 'Dark', dataTheme: 'dark-ui'},
    {key: 'blue', label: 'Blue', dataTheme: 'dark-ui'},
    {key: 'turquoise', label: 'Turquoise', dataTheme: 'light-ui'},
    {key: 'military', label: 'Military', dataTheme: 'light-ui'},
    {key: 'natural', label: 'Natural', dataTheme: 'light-ui'},
];

const MARK_PEOPLE: React.CSSProperties = {borderBottom: '4px double var(--sd-editor-color-mark-people)'};
const MARK_COMPANY: React.CSSProperties = {borderBottom: '4px double var(--sd-editor-color-mark-company)'};
const MARK_ANNOTATION: React.CSSProperties = {borderBottom: '4px solid var(--sd-editor-color-annotation-underline)'};
const MARK_COMMENT: React.CSSProperties = {backgroundColor: 'var(--sd-editor-color-comment-bg)'};

function EditorToolbarMock() {
    return (
        <div className="Editor3-controls d-flex flex-wrap px-1">
            <span className="Editor3-styleButton" data-sd-tooltip="H3" data-flow="down">
                <i className="icon-heading-3"></i>
            </span>
            <span className="Editor3-styleButton Editor3-activeButton" data-sd-tooltip="Ordered list" data-flow="down">
                <i className="icon-ordered-list"></i>
            </span>
            <span className="Editor3-styleButton" data-sd-tooltip="Bold (Ctrl+B)" data-flow="down">
                <i className="icon-bold"></i>
            </span>
            <span className="Editor3-styleButton" data-sd-tooltip="Italic (Ctrl+I)" data-flow="down">
                <i className="icon-italic"></i>
            </span>
            <span className="Editor3-styleButton" data-sd-tooltip="Underline (Ctrl+U)" data-flow="down">
                <i className="icon-underline"></i>
            </span>
            <span className="Editor3-styleButton" data-sd-tooltip="Link (Ctrl+K)" data-flow="down">
                <span className="inactive">
                    <i className="icon-link"></i>
                </span>
            </span>
        </div>
    );
}

function EditorFieldMock(props: {label: string; toolbar?: boolean; children: React.ReactNode}) {
    return (
        <div className="d-flex flex-col gap-1">
            <div>
                <span className="theme-preview__label">{props.label}</span>
            </div>
            <div className="Editor3-root Editor3-editor">
                {props.toolbar === true && <EditorToolbarMock />}
                <div className="DraftEditor-root">
                    <div className="DraftEditor-editorContainer">
                        <div className="public-DraftEditor-content p-2" role="textbox" tabIndex={0}>
                            {props.children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function EditorFieldsMock() {
    return (
        <div className="d-flex flex-col gap-3">
            <EditorFieldMock label="Headline">
                <p className="text-xl font-medium m-0">Storm hits the coast as thousands evacuate</p>
            </EditorFieldMock>

            <EditorFieldMock label="Abstract" toolbar>
                <p className="text-md italic m-0">
                    Coastal towns brace for the strongest storm in a decade, with evacuation orders in place.
                </p>
            </EditorFieldMock>

            <EditorFieldMock label="Body" toolbar>
                <div className="d-flex flex-col gap-2">
                    <p className="text-md m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua{' '}
                        <span style={{color: 'var(--sd-editor-color-text-limit-soft)'}}>
                            cum sociis natoque penatibus et magnis dis parturient montes
                        </span>
                        <span style={{color: 'var(--sd-editor-color-text-limit-hard)'}}>, nascetur ridiculus mus.</span>
                    </p>
                    <ol className="public-DraftStyleDefault-ol m-0">
                        <li>List item 1</li>
                        <li>List item 2</li>
                        <li>List item 3</li>
                    </ol>
                    <p className="text-md m-0">
                        Lorem ipsum dolor sit amet, consectetur{' '}
                        <span
                            style={{
                                color: 'var(--sd-editor-color-removing-text)',
                                textDecoration: 'line-through',
                                backgroundColor: 'var(--sd-editor-color-removing-bg)',
                            }}
                        >
                            adipiscing
                        </span>{' '}
                        elit. Sed do eiusmod tempor{' '}
                        <span
                            style={{
                                color: 'var(--sd-editor-color-adding-text)',
                                backgroundColor: 'var(--sd-editor-color-adding-bg)',
                            }}
                        >
                            incididunt
                        </span>{' '}
                        ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in{' '}
                        <span style={MARK_COMMENT}>voluptate</span> velit esse cillum dolore eu fugiat nulla pariatur.{' '}
                        <span style={MARK_PEOPLE}>Excepteur</span> sint occaecat{' '}
                        <span style={MARK_COMPANY}>Cupidatat</span> non proident, sunt in culpa qui officia{' '}
                        <span style={MARK_ANNOTATION}>deserunt</span> mollit anim id est laborum. Read more on{' '}
                        <a href="#">the storm tracker</a>.
                    </p>
                    <blockquote className="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.
                    </blockquote>
                </div>
            </EditorFieldMock>
        </div>
    );
}

// One themed editor area: the editor theme class plus the matching `data-theme`.
export function EditorThemeScope(props: {theme: IEditorThemeOption; className?: string; children: React.ReactNode}) {
    return (
        <div
            className={`theme-editor sd-editor--theme-${props.theme.key} ${props.className ?? ''}`}
            data-theme={props.theme.dataTheme}
        >
            {props.children}
        </div>
    );
}
