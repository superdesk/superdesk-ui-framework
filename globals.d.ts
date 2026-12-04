// @types/react@16 has no jsx-runtime typings; declare the modules so
// tooling that resolves the automatic JSX runtime still typechecks.
declare module 'react/jsx-runtime';
declare module 'react/jsx-dev-runtime';

declare module '*.svg' {
    const content: string;
    export default content;
}

declare module '*/_big-icon-font.scss' {
    export const icon: string;
}

declare module '*/_icon-font.scss' {
    export const icon: string;
}

declare module '*.scss' {
    const content: {[className: string]: string};
    export default content;
}

declare module '*.jpg' {
    const content: string;
    export default content;
}
