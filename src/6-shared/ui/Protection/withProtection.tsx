import { Box, CircularProgress } from '@mui/material';
import type { ComponentType } from 'react';
import { Navigate } from 'react-router';
import { ROUTES } from '6-shared/config';
import type { UseAuthStrategy } from '6-shared/model/authContext/auth';

export const withProtection = <P extends object>(
    WrappedComponent: ComponentType<P>,
    useAuthStrategy: UseAuthStrategy,
) => {
    const UpgradedComponent = (props: P) => {
        const { isAuthenticated, isReady } = useAuthStrategy();

        if (!isReady) {
            return (
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <CircularProgress aria-label="Loading…" />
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

        return <WrappedComponent {...props} />;
    };

    UpgradedComponent.displayName = `${withProtection.name}(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

    return UpgradedComponent;
};
