import React from 'react';

export interface IUtilityClass {
    className: string;
    declarations: Array<{property: string; value: string}>;
}

interface IProps {
    /** Classes to list: a name prefix such as `'opacity-'`, or a pattern for the name without its dot. */
    match: string | RegExp;
    /** Classes to leave out, matched against the name without its dot. */
    exclude?: RegExp;
    /** Renders a live example for a class, shown in an extra column. */
    preview?: (className: string) => React.ReactNode;
}

const COLOR_FUNCTION = /\b(rgba?|hsla?|lch|oklch|lab|oklab|color)\(/;
const SINGLE_CLASS_SELECTOR = /^\.((?:[A-Za-z0-9_-]|\\.)+)$/;

function unescapeClassName(name: string): string {
    return name.replace(/\\(.)/g, '$1');
}

function parseDeclarations(cssText: string): IUtilityClass['declarations'] {
    return cssText
        .split(';')
        .map((part) => part.trim())
        .filter((part) => part !== '')
        .map((part) => {
            const colon = part.indexOf(':');

            return {property: part.slice(0, colon).trim(), value: part.slice(colon + 1).trim()};
        });
}

/**
 * Reads the utility classes from the stylesheets loaded in the page, so the table always matches the
 * compiled CSS. Only plain class selectors are listed, in stylesheet order.
 */
export function collectClasses(match: IProps['match'], exclude: IProps['exclude']): Array<IUtilityClass> {
    const matches = (name: string) =>
        (typeof match === 'string' ? name.startsWith(match) : match.test(name)) && !exclude?.test(name);
    const byName = new Map<string, IUtilityClass>();
    const seenRules = new Set<string>();

    const visit = (rules: CSSRuleList) => {
        Array.from(rules).forEach((rule) => {
            if (rule instanceof CSSStyleRule) {
                // The same module can be emitted more than once, so identical rules are listed once.
                if (seenRules.has(rule.cssText)) {
                    return;
                }

                seenRules.add(rule.cssText);

                // A rule can name several classes (`.ml-auto, .ms-auto`); each gets its own row.
                rule.selectorText.split(',').forEach((selector) => {
                    const selectorMatch = SINGLE_CLASS_SELECTOR.exec(selector.trim());
                    const className = selectorMatch == null ? null : unescapeClassName(selectorMatch[1]);

                    if (className == null || !matches(className)) {
                        return;
                    }

                    const entry = byName.get(className) ?? {className, declarations: []};

                    entry.declarations.push(...parseDeclarations(rule.style.cssText));
                    byName.set(className, entry);
                });
            } else if ('cssRules' in rule) {
                visit((rule as CSSGroupingRule).cssRules);
            }
        });
    };

    Array.from(document.styleSheets).forEach((sheet) => {
        let rules: CSSRuleList;

        try {
            rules = sheet.cssRules;
        } catch {
            return; // a stylesheet from another origin can't be read
        }

        visit(rules);
    });

    return Array.from(byName.values());
}

/** Computes what a declaration that uses a token resolves to, by applying the class to a hidden element. */
function useResolvedValues(classes: Array<IUtilityClass>): Map<string, string> {
    const [resolved, setResolved] = React.useState(new Map<string, string>());

    React.useLayoutEffect(() => {
        const probe = document.createElement('div');

        probe.setAttribute('aria-hidden', 'true');
        probe.className = 'utility-table__probe';
        document.body.appendChild(probe);

        const values = new Map<string, string>();

        classes.forEach(({className, declarations}) => {
            const element = document.createElement('div');

            element.className = className;
            probe.appendChild(element);

            const style = getComputedStyle(element);

            declarations.forEach(({property, value}) => {
                const computed = style.getPropertyValue(property);

                // Computed colours read as `color(srgb …)` or `lch(…)`, which says less than the token name.
                if (value.includes('var(') && computed !== '' && !COLOR_FUNCTION.test(computed)) {
                    values.set(`${className} ${property}`, computed);
                }
            });
        });

        probe.remove();
        setResolved(values);
    }, [classes]);

    return resolved;
}

export const UtilityTable = ({match, exclude, preview}: IProps) => {
    const [classes] = React.useState(() => collectClasses(match, exclude));
    const resolved = useResolvedValues(classes);
    const hasTokens = resolved.size > 0;

    return (
        <div className="utility-table sb-unstyled">
            <table>
                <thead>
                    <tr>
                        <th>Class</th>
                        <th>CSS</th>
                        {hasTokens && <th>Value</th>}
                        {preview != null && <th>Example</th>}
                    </tr>
                </thead>
                <tbody>
                    {classes.length === 0 && (
                        <tr>
                            <td colSpan={4} className="utility-table__empty">
                                No classes match <code>{String(match)}</code>.
                            </td>
                        </tr>
                    )}
                    {classes.map(({className, declarations}) => (
                        <tr key={className}>
                            <td>
                                <code className="utility-table__class">{className}</code>
                            </td>
                            <td>
                                {declarations.map(({property, value}) => (
                                    <code key={property} className="utility-table__declaration">
                                        {property}: {value};
                                    </code>
                                ))}
                            </td>
                            {hasTokens && (
                                <td>
                                    {declarations.map(({property}) => {
                                        const value = resolved.get(`${className} ${property}`);

                                        return value == null ? null : (
                                            <code key={property} className="utility-table__value">
                                                {value}
                                            </code>
                                        );
                                    })}
                                </td>
                            )}
                            {preview != null && <td className="utility-table__preview">{preview(className)}</td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
