import * as React from 'react';
import classNames from 'classnames';
import {IconV2} from './IconV2';

export interface IDropZoneProps {
    /**
     * `panel` draws the dashed drop target with the icon, heading and text, followed by `children`.
     * `plain` draws no frame of its own and wraps `children`, showing the drop target only while
     * something is dragged over it. Defaults to `panel`.
     */
    appearance?: 'panel' | 'plain';

    icon?: boolean;
    iconSmall?: boolean;
    heading?: string;
    text?: string;
    children?: React.ReactNode;
    className?: string;

    /** Whether a drag is accepted. Defaults to accepting everything. */
    canDrop?(event: DragEvent): boolean;
    onDrop?(event: DragEvent): void;

    /** Makes a `panel` clickable, opening the file picker. */
    onFileSelect?(files: Array<File>): void;
    fileAccept?: string;
    multiple?: boolean;

    disabled?: boolean;

    'data-test-id'?: string;

    /** @deprecated Has no effect. */
    width?: 'auto' | 'full';
    /** @deprecated Has no effect. */
    state?: 'normal' | 'active';
    /** @deprecated Has no effect. */
    value?: 'button' | 'submit' | 'reset';
}

interface IState {
    dragOver: boolean;
}

export class DropZone extends React.PureComponent<IDropZoneProps, IState> {
    private elem = React.createRef<HTMLDivElement>();

    /**
     * dragenter and dragleave fire for every child the pointer crosses, so the target counts them
     * rather than trusting the last one.
     */
    private dragDepth = 0;

    constructor(props: IDropZoneProps) {
        super(props);

        this.state = {
            dragOver: false,
        };

        this.onDragEnter = this.onDragEnter.bind(this);
        this.onDragOver = this.onDragOver.bind(this);
        this.onDragLeave = this.onDragLeave.bind(this);
        this.onDrop = this.onDrop.bind(this);
    }

    /**
     * Native listeners rather than React's: a drop this zone takes must not reach drop handlers
     * further up, including the jQuery and Angular ones that React's stopPropagation cannot stop.
     */
    componentDidMount() {
        const elem = this.elem.current;

        if (elem != null) {
            elem.addEventListener('dragenter', this.onDragEnter);
            elem.addEventListener('dragover', this.onDragOver);
            elem.addEventListener('dragleave', this.onDragLeave);
            elem.addEventListener('drop', this.onDrop);
        }
    }

    componentWillUnmount() {
        const elem = this.elem.current;

        if (elem != null) {
            elem.removeEventListener('dragenter', this.onDragEnter);
            elem.removeEventListener('dragover', this.onDragOver);
            elem.removeEventListener('dragleave', this.onDragLeave);
            elem.removeEventListener('drop', this.onDrop);
        }
    }

    private accepts(event: DragEvent): boolean {
        return this.props.disabled !== true && (this.props.canDrop == null || this.props.canDrop(event));
    }

    private onDragEnter(event: DragEvent) {
        if (!this.accepts(event)) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        this.dragDepth += 1;

        if (!this.state.dragOver) {
            this.setState({dragOver: true});
        }
    }

    private onDragOver(event: DragEvent) {
        if (!this.accepts(event)) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        if (!this.state.dragOver) {
            this.setState({dragOver: true});
        }
    }

    private onDragLeave() {
        this.dragDepth = Math.max(0, this.dragDepth - 1);

        if (this.dragDepth === 0 && this.state.dragOver) {
            this.setState({dragOver: false});
        }
    }

    private onDrop(event: DragEvent) {
        this.dragDepth = 0;

        if (this.state.dragOver) {
            this.setState({dragOver: false});
        }

        if (!this.accepts(event)) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        this.props.onDrop?.(event);
    }

    render() {
        const {appearance = 'panel', disabled, onFileSelect} = this.props;
        const plain = appearance === 'plain';
        const canPickFiles = !plain && disabled !== true && onFileSelect != null;

        const classes = classNames(
            'sd-dropzone__drop-target',
            {
                'sd-dropzone__drop-target--plain': plain,
                'sd-dropzone__drop-target--disabled': disabled === true,
                'sd-dropzone__drop-target--ondragover': this.state.dragOver,
            },
            this.props.className,
        );

        return (
            <div className={classes} ref={this.elem} data-test-id={this.props['data-test-id']}>
                <div className="sd-dropzone__target-border" />
                {canPickFiles && (
                    <input
                        type="file"
                        className="sd-dropzone__input"
                        accept={this.props.fileAccept}
                        multiple={this.props.multiple}
                        onChange={(event) => {
                            const files = event.target.files;

                            if (files != null && files.length > 0) {
                                onFileSelect(Array.from(files));
                            }

                            // lets the same file be picked again
                            event.target.value = '';
                        }}
                    />
                )}
                {!plain && this.props.icon ? (
                    <figure
                        className={classNames('sd-dropzone__icon', {
                            'sd-dropzone__icon--small': this.props.iconSmall,
                        })}
                        aria-hidden="true"
                    >
                        <IconV2 name="cloud-upload" size={this.props.iconSmall ? 'medium' : 'large'} />
                    </figure>
                ) : null}
                {!plain && this.props.heading ? <h4 className="sd-dropzone__heading">{this.props.heading}</h4> : null}
                {!plain && this.props.text ? <p className="sd-dropzone__description">{this.props.text}</p> : null}
                {this.props.children}
            </div>
        );
    }
}
