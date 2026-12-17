import React from 'react';

type GuidelineType = 'do' | 'dont' | 'caution';

const HEADINGS: Record<GuidelineType, string> = {
    do: 'Do',
    dont: "Don't",
    caution: 'Caution',
};

interface IExampleProps {
    type: GuidelineType;
    /** Screenshots, shown one below the other. They are 2x, so `width` is half their pixel width. */
    images?: Array<string>;
    width?: number;
    alt?: string;
    /** A live example, shown in place of or after the images. */
    example?: React.ReactNode;
    children?: React.ReactNode;
}

/** An example of a guideline in practice, captioned Do, Don't or Caution. */
export const Example = ({type, images = [], width, alt = '', example, children}: IExampleProps) => (
    <figure className={`guideline-example guideline-example--${type}`}>
        <div className="guideline-example__media">
            {images.map((src) => (
                <img key={src} src={src} width={width} alt={alt} />
            ))}
            {example}
        </div>
        <figcaption className="guideline-example__caption">
            <strong className="guideline-example__heading">{HEADINGS[type]}.</strong> {children}
        </figcaption>
    </figure>
);

/** Examples side by side, wrapping on narrow pages. */
export const ExampleRow = ({children}: {children: React.ReactNode}) => (
    <div className="guideline-example-row">{children}</div>
);

interface IRuleProps {
    type: GuidelineType;
    title?: string;
    /** Shown as a list. */
    items?: Array<string>;
    children?: React.ReactNode;
}

/** A Do, Don't or Caution box for rules that have no picture. */
export const Rule = ({type, title, items, children}: IRuleProps) => (
    <div className={`guideline-rule guideline-rule--${type}`}>
        <strong className="guideline-rule__title">{title ?? HEADINGS[type]}</strong>
        {items != null && (
            <ul>
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        )}
        {children}
    </div>
);

/** Rules side by side, wrapping on narrow pages. */
export const RuleRow = ({children}: {children: React.ReactNode}) => (
    <div className="guideline-rule-row">{children}</div>
);
