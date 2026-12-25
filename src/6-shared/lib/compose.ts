import type { ComponentType } from 'react';

export const compose =
    (...hocs: Array<(_Component: ComponentType) => ComponentType>) =>
    (Component: ComponentType) =>
        hocs.reduceRight((AccumulatedComponent, hoc) => hoc(AccumulatedComponent), Component);
