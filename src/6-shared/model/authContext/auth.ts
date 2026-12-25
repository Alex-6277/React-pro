export interface AuthInfo {
    userId: string;
    name?: string;
}

export const createEmptyAuthContextInfo = (): AuthInfo => ({
    userId: '',
    name: '',
});

export interface AuthMethods {
    login: (authInfo: AuthInfo) => void;
    logout: () => void;
}

export type AuthContextModel = AuthInfo & AuthMethods;

export type UseAuthStrategy = () => {
    isAuthenticated: boolean;
    isReady: boolean;
};
