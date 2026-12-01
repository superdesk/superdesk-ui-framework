import * as React from 'react';
import {IconV2} from '../IconV2';

interface IProps {
    header: string;
    children?: React.ReactNode;
    theme?: string;
}

export const Layout = ({header, children, theme}: IProps) => {
    return (
        <div className="sd-app-shell" data-theme={theme}>
            <div className="sd-main-menu">
                <div className="sd-main-menu__inner"></div>
            </div>
            <header className="sd-top-menu">
                <a className="sd-top-menu__collapse-nav">
                    <IconV2 name="menu" className="icon--white" />
                </a>
                <p className="sd-top-menu__header">{header}</p>
            </header>
            <section id="1" className="sd-content sd-content-wrapper">
                {children}
            </section>
            <footer className="sd-bottom-bar">Footer</footer>
        </div>
    );
};
