import { type ComponentType, useCallback, useMemo, useState } from 'react';
import { JWT_ACCESS_LS_KEY, JWT_LS_KEY, JWT_REFRESH_LS_KEY, USER_INFO_LS_KEY } from '6-shared/config/constants';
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
        const accessTokenLS = loadFromLS<string>({ key: JWT_LS_KEY, subTitle: JWT_ACCESS_LS_KEY });
        const refreshTokenLS = loadFromLS<string>({ key: JWT_LS_KEY, subTitle: JWT_REFRESH_LS_KEY });

        const userInfoLS = loadFromLS<Pick<AuthInfo, 'userId' | 'name'>>({ key: USER_INFO_LS_KEY });

        const emptyValue = createEmptyAuthContextInfo();

        return {
            accessToken: accessTokenLS || emptyValue.accessToken,
            refreshToken: refreshTokenLS || emptyValue.refreshToken,
            userId: userInfoLS?.userId || emptyValue.userId,
            name: userInfoLS?.name || emptyValue.name,
        };
    });

    const login: AuthMethods['login'] = useCallback(
        (authInfo) => {
            setAuthInfo(authInfo);

            const { accessToken, refreshToken, ...user } = authInfo;

            saveToLocaleStorage({
                key: JWT_LS_KEY,
                subTitle: JWT_ACCESS_LS_KEY,
                state: accessToken,
            });
            saveToLocaleStorage({
                key: JWT_LS_KEY,
                subTitle: JWT_REFRESH_LS_KEY,
                state: refreshToken,
            });
            saveToLocaleStorage({
                key: USER_INFO_LS_KEY,
                state: user,
            });
        },
        [setAuthInfo],
    );

    const logout: AuthMethods['logout'] = useCallback(() => {
        clearLS({ key: JWT_LS_KEY });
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
            <WrappedComponent />
        </AuthContext>
    );
};
