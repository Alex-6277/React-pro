import { type ComponentType, useCallback, useMemo, useState } from 'react';
import { USER_INFO_LS_KEY } from '6-shared/config/constants';
import { clearLS, loadFromLS, saveToLocaleStorage } from '6-shared/lib/localStorage';
import {
    AuthContext,
    type AuthContextModel,
    type AuthInfo,
    type AuthMethods,
    createEmptyAuthContextInfo,
} from '6-shared/model/authContext';

export const withAuthContext = (WrappedComponent: ComponentType) => () => {
    const [authInfo, setAuthInfo] = useState<AuthInfo>(() => {
        const userInfoLS = loadFromLS<Pick<AuthInfo, 'userId' | 'name'>>({ key: USER_INFO_LS_KEY });

        const emptyValue = createEmptyAuthContextInfo();

        return {
            userId: userInfoLS?.userId || emptyValue.userId,
            name: userInfoLS?.name || emptyValue.name,
        };
    });

    const login: AuthMethods['login'] = useCallback(
        (authInfo) => {
            setAuthInfo(authInfo);

            const { ...user } = authInfo;

            saveToLocaleStorage({
                key: USER_INFO_LS_KEY,
                state: user,
            });
        },
        [setAuthInfo],
    );

    const logout: AuthMethods['logout'] = useCallback(() => {
        clearLS({ key: USER_INFO_LS_KEY });

        setAuthInfo(createEmptyAuthContextInfo());
    }, []);

    const contextValue: AuthContextModel = useMemo(
        () => ({
            ...authInfo,
            login,
            logout,
        }),
        [authInfo, logout, login],
    );

    return (
        <AuthContext value={contextValue}>
            <WrappedComponent/>
        </AuthContext>
    );
};
