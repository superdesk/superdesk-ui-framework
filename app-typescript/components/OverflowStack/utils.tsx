import * as React from 'react';

export const defaultIndicator = (count: number) => <span className="overflow-stack__indicator-content">+{count}</span>;

export const renderHiddenItemDefault = (item: React.ReactNode, index: number) => (
    <div key={index} className="overflow-stack__popover-item">
        {item}
    </div>
);
