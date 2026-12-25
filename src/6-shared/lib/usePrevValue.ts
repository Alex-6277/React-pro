import { useRef } from 'react';

export const usePrevValue = <V>(value: V): V => {
    const storeRef = useRef({
        actualValue: value,
        prevValue: value,
    });

    if (!Object.is(storeRef.current.actualValue, value)) {
        storeRef.current = {
            prevValue: storeRef.current.actualValue,
            actualValue: value,
        };
    }

    return storeRef.current.prevValue;
};
