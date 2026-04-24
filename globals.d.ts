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
