import React from 'react';

export default {
    title: 'Basic Components/IconV2/Sandbox',
    parameters: {
        docs: {
            description: {
                component:
                    'Staging area for icons being cleaned up before moving to app/img/icons/. ' +
                    'Drop .svg files in app/img/icons-sandbox/ — they appear here automatically. ' +
                    'Use the color control to verify currentColor inheritance and spot hardcoded fills/strokes.',
            },
        },
    },
};

// Auto-discover all SVGs in the sandbox folder (no manual imports needed)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const req = (require as any).context('../../../app/img/icons-sandbox', false, /\.svg$/);
const sandboxIcons: Array<{name: string; svgContent: string}> = req.keys().map((key: string) => ({
    name: key.replace(/^\.\//, '').replace(/\.svg$/, ''),
    svgContent: req(key) as string,
}));

const SIZES = [12, 16, 24, 32, 48];

export const AllSandboxIcons = {
    args: {
        color: '#333333',
        background: '#ffffff',
    },
    argTypes: {
        color: {control: 'color', description: 'Applied via CSS color — tests currentColor inheritance'},
        background: {control: 'color', description: 'Background color of the preview area'},
    },
    render: ({color, background}: {color: string; background: string}) => {
        if (sandboxIcons.length === 0) {
            return (
                <p className="font-mono text-color-muted">
                    No SVG files found in <code>app/img/icons-sandbox/</code>. Drop some .svg files there to get started.
                </p>
            );
        }

        return (
            <div className="p-3" style={{background}}>
                {sandboxIcons.map(({name, svgContent}) => (
                    <div key={name} className="mb-4">
                        <div className="font-mono text-xs text-color-muted mb-1">
                            {name}.svg
                        </div>
                        <div className="d-flex items-center gap-2" style={{color}}>
                            {SIZES.map((px) => (
                                <div key={px} className="d-flex flex-col items-center gap-0-5">
                                    <span
                                        className="d-inline-flex flex-shrink-0"
                                        style={{width: px, height: px}}
                                        // eslint-disable-next-line react/no-danger
                                        dangerouslySetInnerHTML={{
                                            __html: svgContent
                                                .replace(/\s+width="[^"]*"/, '')
                                                .replace(/\s+height="[^"]*"/, '')
                                                .replace('<svg', `<svg width="${px}" height="${px}"`),
                                        }}
                                    />
                                    <span className="font-mono text-2xs text-color-subdued">{px}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        );
    },
};
