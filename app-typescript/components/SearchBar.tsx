import React, {forwardRef, useState, useRef, useCallback, useImperativeHandle, useEffect, useMemo} from 'react';
import classNames from 'classnames';
import debounce from 'lodash/debounce';
import uniqueId from 'lodash/uniqueId';
import {IconV2} from './IconV2';
import {gettext} from '../translations';

/**
 * The imperative handle a `ref` on SearchBar receives (not a component
 * instance or a DOM node).
 */
export interface ISearchBarHandle {
    focus: () => void;
    search: () => void;
}

interface IProps {
    children?: React.ReactNode;

    /**
     * Defaults to `expanded`
     */
    type?: 'expanded' | 'collapsed';

    placeholder: string;
    boxed?: boolean;

    /**
     * Applied to the outer container, for spacing the bar in its layout.
     */
    className?: string;

    hideSearchButton?: boolean;

    /**
     * Text shown in the input. Changing it replaces what is currently there;
     * while it stays the same the input follows the user's typing, so a parent
     * only has to keep it in sync with what it last got from `onSubmit`.
     * Omit it to let the component own the value entirely.
     */
    value?: string;

    searchOptions?: {
        searchOnType: true;

        /**
         * Defaults to 300ms
         */
        searchDelay: number;

        /**
         * Shortest term that triggers a search while typing. Defaults to 3.
         * Submitting explicitly is never subject to it.
         */
        minLength?: number;
    };

    'data-test-id'?: string; // set on the outer container, not on the input

    onSubmit(value: string): void;
}

export const SearchBar = forwardRef<ISearchBarHandle, IProps>((props, ref) => {
    const {type = 'expanded', boxed = false} = props;
    const searchOnType = props.searchOptions?.searchOnType ?? false;
    const minLength = props.searchOptions?.minLength ?? 3;

    const [focused, setFocused] = useState(false);
    const [keyDown, setKeyDown] = useState(false);
    const [value, setValue] = useState(props.value ?? '');

    /**
     * Adopt `value` only when the parent changes it. Otherwise every echo of a
     * submitted search would overwrite what has been typed since.
     */
    const [previousValueProp, setPreviousValueProp] = useState(props.value);

    if (props.value !== previousValueProp) {
        setPreviousValueProp(props.value);
        setValue(props.value ?? '');
    }

    const containerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    /**
     * Ties the icon to its own input, so several bars can share a page without
     * colliding on a fixed id.
     */
    const inputId = useMemo(() => uniqueId('sd-searchbar-input-'), []);

    /**
     * Lets the debounced search reach the latest `onSubmit` without rebuilding,
     * and so resetting, the debounce whenever the parent passes a new one.
     */
    const onSubmitRef = useRef(props.onSubmit);

    useEffect(() => {
        onSubmitRef.current = props.onSubmit;
    }, [props.onSubmit]);

    const submitDebounced = useMemo(
        () => debounce((nextValue: string) => onSubmitRef.current(nextValue), props.searchOptions?.searchDelay ?? 300),
        [props.searchOptions?.searchDelay],
    );

    useEffect(() => () => submitDebounced.cancel(), [submitDebounced]);

    /**
     * An explicit search: pressing Enter, the search button, or `search()` on
     * the ref. It supersedes anything the debounce still has pending.
     */
    const submit = useCallback(
        (nextValue: string) => {
            submitDebounced.cancel();
            props.onSubmit(nextValue);
        },
        [submitDebounced, props.onSubmit],
    );

    useImperativeHandle(ref, () => ({
        focus: () => {
            setFocused(true);
            searchInputRef.current?.focus();
        },
        search: () => {
            submit(value);
        },
    }));

    useEffect(() => {
        const mouseDownHandler = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setFocused(false);
            }
        };

        document.addEventListener('mousedown', mouseDownHandler);

        return () => {
            document.removeEventListener('mousedown', mouseDownHandler);
        };
    }, []);

    const containerClasses = classNames('sd-searchbar', props.className, {
        [`sd-searchbar--${type}`]: type,
        'sd-searchbar--expanded': type === 'expanded',
        'sd-searchbar--focused': focused,
        'sd-searchbar--boxed': boxed,
    });
    const searchButtonClasses = classNames('sd-searchbar__search-btn', {
        'sd-searchbar__search-btn--active': keyDown,
    });

    return (
        <div className={containerClasses} ref={containerRef} data-test-id={props['data-test-id']}>
            {props.children}
            <label className="sd-searchbar__icon" htmlFor={inputId}>
                <IconV2 name="search" />
            </label>
            <input
                id={inputId}
                ref={searchInputRef}
                className="sd-searchbar__input"
                type="text"
                placeholder={props.placeholder}
                value={value}
                onKeyPress={(event) => {
                    if (event.key === 'Enter') {
                        submit(value);
                        setKeyDown(true);
                    }
                }}
                onKeyUp={(event) => {
                    if (event.key === 'Enter') {
                        setKeyDown(false);
                    }
                }}
                onChange={(event) => {
                    const nextValue = event.target.value;

                    setValue(nextValue);

                    if (searchOnType) {
                        if (nextValue.length === 0 || nextValue.length >= minLength) {
                            submitDebounced(nextValue);
                        } else {
                            // Keep a longer term that is still pending from firing
                            // once it has been trimmed back below the threshold.
                            submitDebounced.cancel();
                        }
                    }
                }}
                onFocus={() => setFocused(true)}
            />
            {value && (
                <button
                    className="sd-searchbar__cancel"
                    aria-label={gettext('Clear')}
                    onClick={() => {
                        setValue('');
                        submit('');
                    }}
                >
                    <IconV2 name="circle-x" size="small" />
                </button>
            )}
            {!props.hideSearchButton && value && !searchOnType && (
                <button
                    className={searchButtonClasses}
                    aria-label={gettext('Search')}
                    onClick={() => {
                        submit(value);
                    }}
                >
                    <IconV2 name="chevron-right" />
                </button>
            )}
        </div>
    );
});
