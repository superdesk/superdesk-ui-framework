import {describe, it, afterEach} from 'mocha';
import * as assert from 'assert';
import {mount, ReactWrapper} from 'enzyme';
import * as React from 'react';
import {DropZone} from './DropZone';

function dispatchDrag(target: Element, type: string): Event {
    const event = new Event(type, {bubbles: true, cancelable: true});

    target.dispatchEvent(event);

    return event;
}

describe('DropZone', () => {
    let wrapper: ReactWrapper | null = null;
    let host: HTMLDivElement | null = null;

    function render(element: React.ReactElement) {
        host = document.createElement('div');
        document.body.appendChild(host);
        wrapper = mount(element, {attachTo: host});

        return wrapper.getDOMNode();
    }

    afterEach(() => {
        wrapper?.detach();
        host?.remove();
        wrapper = null;
        host = null;
    });

    it('passes an accepted drop to onDrop and keeps the browser from opening it', () => {
        const dropped: Array<Event> = [];
        const target = render(<DropZone canDrop={() => true} onDrop={(dropEvent) => dropped.push(dropEvent)} />);

        const event = dispatchDrag(target, 'drop');

        assert.deepStrictEqual(dropped, [event]);
        assert.strictEqual(event.defaultPrevented, true);
    });

    it('ignores a drop that canDrop rejects', () => {
        const dropped: Array<Event> = [];
        const target = render(<DropZone canDrop={() => false} onDrop={(dropEvent) => dropped.push(dropEvent)} />);

        const event = dispatchDrag(target, 'drop');

        assert.strictEqual(dropped.length, 0);
        assert.strictEqual(event.defaultPrevented, false);
    });

    it('ignores drops while disabled', () => {
        const dropped: Array<Event> = [];
        const target = render(<DropZone disabled onDrop={(dropEvent) => dropped.push(dropEvent)} />);

        dispatchDrag(target, 'drop');

        assert.strictEqual(dropped.length, 0);
    });

    it('keeps an accepted drop from reaching handlers further up, and lets a rejected one through', () => {
        let reachedParent = 0;
        const target = render(<DropZone canDrop={(event) => event.type === 'drop'} onDrop={() => undefined} />);

        host!.addEventListener('drop', () => reachedParent++);
        host!.addEventListener('dragover', () => reachedParent++);

        dispatchDrag(target, 'drop');
        assert.strictEqual(reachedParent, 0);

        dispatchDrag(target, 'dragover');
        assert.strictEqual(reachedParent, 1);
    });

    it('stays in the dragover state while the pointer crosses its children', () => {
        const target = render(
            <DropZone appearance="plain">
                <span className="child" />
            </DropZone>,
        );
        const child = target.querySelector('.child')!;
        const isDragOver = () => target.classList.contains('sd-dropzone__drop-target--ondragover');

        dispatchDrag(target, 'dragenter');
        dispatchDrag(child, 'dragenter');
        dispatchDrag(target, 'dragleave');
        assert.strictEqual(isDragOver(), true);

        dispatchDrag(child, 'dragleave');
        assert.strictEqual(isDragOver(), false);
    });

    it('offers the file picker only on a panel with onFileSelect', () => {
        assert.strictEqual(render(<DropZone />).querySelector('input'), null);
        wrapper?.detach();

        assert.notStrictEqual(render(<DropZone onFileSelect={() => undefined} />).querySelector('input'), null);
        wrapper?.detach();

        assert.strictEqual(
            render(<DropZone appearance="plain" onFileSelect={() => undefined} />).querySelector('input'),
            null,
        );
    });

    it('draws only its children when plain', () => {
        const target = render(
            <DropZone appearance="plain" icon heading="Heading" text="Text">
                <span className="child" />
            </DropZone>,
        );

        assert.strictEqual(target.querySelector('.sd-dropzone__icon'), null);
        assert.strictEqual(target.querySelector('.sd-dropzone__heading'), null);
        assert.notStrictEqual(target.querySelector('.child'), null);
    });
});
