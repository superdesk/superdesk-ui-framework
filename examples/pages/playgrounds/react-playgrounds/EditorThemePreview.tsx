import * as React from 'react';
import {Heading, Text} from '../../../../app-typescript/index';
import {
    EDITOR_THEMES,
    EditorFieldsMock,
    EditorThemeScope,
} from '../../../../app-typescript/components/ThemeScopes.mock';

export function EditorThemePreviews() {
    return (
        <div className="d-flex flex-wrap items-start gap-2">
            {EDITOR_THEMES.map((theme) => (
                <EditorThemeScope
                    key={theme.key}
                    theme={theme}
                    className="d-flex flex-col gap-2 p-3 radius-md sd-width--medium"
                >
                    <div className="d-flex flex-col gap-0-5">
                        <Heading type="h5" weight="medium">
                            {theme.label}
                        </Heading>
                        <Text size="x-small" color="muted" className="m-0">
                            {`sd-editor--theme-${theme.key}${
                                theme.dataTheme ? ` · data-theme="${theme.dataTheme}"` : ' · follows the global theme'
                            }`}
                        </Text>
                    </div>
                    <EditorFieldsMock />
                </EditorThemeScope>
            ))}
        </div>
    );
}
