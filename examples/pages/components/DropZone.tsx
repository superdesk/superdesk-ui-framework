import * as React from 'react';
import * as Markup from '../../js/react';
import {DropZone, Prop, PropsList} from '../../../app-typescript';

interface IProps {
    children?: React.ReactNode;
}

export default class DropZoneDoc extends React.Component<IProps> {
    render() {
        return (
            <section className="docs-page__container">
                <h2 className="docs-page__h2">DropZone</h2>

                <Markup.ReactMarkupCodePreview>
                    {`
                    <DropZone text="Drag one or more files here to upload them, or just click on the field." />
                `}
                </Markup.ReactMarkupCodePreview>

                <p className="docs-page__paragraph">
                    A dashed target for dropping files, or clicking to pick them. It can show an upload icon (in two
                    sizes) and a heading above the text.
                </p>

                <Markup.ReactMarkup>
                    <Markup.ReactMarkupPreview>
                        <p className="docs-page__paragraph">// Basic</p>
                        <div className="docs-page__content-row">
                            <DropZone text="Drag one or more files here to upload them, or just click on the field."></DropZone>
                        </div>

                        <p className="docs-page__paragraph">// With heading</p>
                        <div className="docs-page__content-row">
                            <DropZone
                                heading="Nothing here yet"
                                text="Drag one or more files here to upload them, or just click on the field."
                            ></DropZone>
                        </div>

                        <p className="docs-page__paragraph">// With icon</p>
                        <div className="docs-page__content-row">
                            <DropZone
                                icon={true}
                                text="Drag one or more files here to upload them, or just click on the field."
                            ></DropZone>
                        </div>

                        <p className="docs-page__paragraph">// With small icon</p>
                        <div className="docs-page__content-row">
                            <DropZone
                                icon={true}
                                iconSmall={true}
                                text="Drag one or more files here to upload them, or just click on the field."
                            ></DropZone>
                        </div>

                        <p className="docs-page__paragraph">// With heading & icon</p>
                        <div className="docs-page__content-row">
                            <DropZone
                                icon={true}
                                heading="Nothing here yet"
                                text="Drag one or more files here to upload them, or just click on the field."
                            ></DropZone>
                        </div>

                        <p className="docs-page__paragraph">// With file picker</p>
                        <div className="docs-page__content-row">
                            <DropZone
                                icon={true}
                                text="Drag one or more files here to upload them, or just click on the field."
                                multiple={true}
                                onDrop={() => false}
                                onFileSelect={() => false}
                            ></DropZone>
                        </div>

                        <p className="docs-page__paragraph">// Plain, wrapping existing content</p>
                        <div className="docs-page__content-row">
                            <DropZone appearance="plain" onDrop={() => false}>
                                <div className="p-3 text-sm">Drag a file over this content.</div>
                            </DropZone>
                        </div>

                        <p className="docs-page__paragraph">// Disabled</p>
                        <div className="docs-page__content-row">
                            <DropZone disabled={true} text="Uploads are not available right now."></DropZone>
                        </div>
                    </Markup.ReactMarkupPreview>
                    <Markup.ReactMarkupCode>
                        {`
                        // Basic
                        <DropZone text="Drag one or more files here to upload them, or just click on the field." />

                        // With heading
                        <DropZone
                            heading="Nothing here yet"
                            text="Drag one or more files here to upload them, or just click on the field."
                        />

                        // With icon
                        <DropZone
                            icon={true}
                            text="Drag one or more files here to upload them, or just click on the field."
                        />

                        // With small icon
                        <DropZone
                            icon={true}
                            iconSmall={true}
                            text="Drag one or more files here to upload them, or just click on the field."
                        />

                        // With heading & icon
                        <DropZone
                            icon={true}
                            heading="Nothing here yet"
                            text="Drag one or more files here to upload them, or just click on the field."
                        />

                        // With file picker
                        <DropZone
                            icon={true}
                            text="Drag one or more files here to upload them, or just click on the field."
                            multiple={true}
                            canDrop={(event) => event.dataTransfer?.types.includes('Files') === true}
                            onDrop={(event) => upload(Array.from(event.dataTransfer.files))}
                            onFileSelect={(files) => upload(files)}
                        />

                        // Plain, wrapping existing content
                        <DropZone appearance="plain" canDrop={canDrop} onDrop={onDrop}>
                            <MediaCarousel ... />
                        </DropZone>

                        // Disabled
                        <DropZone disabled={true} text="Uploads are not available right now." />
                    `}
                    </Markup.ReactMarkupCode>
                </Markup.ReactMarkup>

                <h3 className="docs-page__h3">Props</h3>
                <PropsList>
                    <Prop
                        name="appearance"
                        isRequired={false}
                        type="panel | plain"
                        default="panel"
                        description="panel draws the drop target with its icon, heading and text, followed by children. plain draws only the children and shows the drop target while dragging."
                    />
                    <Prop
                        name="canDrop"
                        isRequired={false}
                        type="(event: DragEvent) => boolean"
                        default="accepts everything"
                        description="Whether a drag is accepted. An accepted drop does not reach drop handlers further up."
                    />
                    <Prop
                        name="onDrop"
                        isRequired={false}
                        type="(event: DragEvent) => void"
                        default="/"
                        description="Called with the native drop event."
                    />
                    <Prop
                        name="onFileSelect"
                        isRequired={false}
                        type="(files: Array<File>) => void"
                        default="/"
                        description="Makes a panel clickable, opening the file picker."
                    />
                    <Prop
                        name="fileAccept"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="The file input accept attribute."
                    />
                    <Prop
                        name="multiple"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description="Allow picking several files."
                    />
                    <Prop
                        name="disabled"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description="Accept no drops and no clicks."
                    />
                    <Prop
                        name="children"
                        isRequired={false}
                        type="ReactNode"
                        default="/"
                        description="Rendered after the text in a panel, or wrapped when plain."
                    />
                    <Prop
                        name="text"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Description shown in the drop target."
                    />
                    <Prop
                        name="heading"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Heading shown above the text."
                    />
                    <Prop
                        name="icon"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description="Show the upload icon."
                    />
                    <Prop
                        name="iconSmall"
                        isRequired={false}
                        type="boolean"
                        default="false"
                        description="Use the smaller upload icon. Has no effect without icon."
                    />
                    <Prop
                        name="className"
                        isRequired={false}
                        type="string"
                        default="/"
                        description="Add helper classes or custom CSS styles. Add sd-dropzone__drop-target--height-l for a taller target."
                    />
                </PropsList>
            </section>
        );
    }
}
