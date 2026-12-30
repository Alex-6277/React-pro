import { Box, LinearProgress } from '@mui/material';
import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';
import { Navigate } from 'react-router';
import { toast } from 'react-toastify';
import { ROUTES } from '6-shared/config';
import type { UseAuthStrategy } from '6-shared/model/authContext';

interface Props {
    useAuthStrategy: UseAuthStrategy;
}

export const ProtectionWrapper = ({ children, useAuthStrategy }: PropsWithChildren<Props>) => {
    const { isAuthenticated, isReady } = useAuthStrategy();

    useEffect(() => {
        if (!isReady) return;
        if (!isAuthenticated) toast.error('Доступ запрещен, авторизуйтесь!');
    }, [isReady, isAuthenticated]);

    if (!isReady) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <LinearProgress aria-label="Загрузка…" />
            </Box>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to={ROUTES.SignIn}
                state={{
                    from: `${location.pathname}${location.search}${location.hash}`,
                }}
                replace
            />
        );
    }

    return children;
};
