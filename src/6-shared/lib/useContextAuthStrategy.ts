import { useLayoutEffect, useState } from 'react';
import { useAuthContext } from '6-shared/model/authContext';
import type { UseAuthStrategy } from '../model/authContext/auth';

export const useContextAuthStrategy: UseAuthStrategy = () => {
    const [isReady, setIsReady] = useState(false);

    const { accessToken } = useAuthContext();

    useLayoutEffect(() => {
        const timeoutId = setTimeout(() => setIsReady(true), 2e3);

        return () => clearTimeout(timeoutId);
    }, []);

    return {
        isAuthenticated: !!accessToken,
        isReady,
    };
};
