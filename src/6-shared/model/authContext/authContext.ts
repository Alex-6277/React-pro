import { createContext, useContext } from 'react';
import type { AuthContextModel } from './auth';

export const AuthContext = createContext<AuthContextModel | null>(null);

export const useAuthContext = () => {
    const authContext = useContext(AuthContext);

    if (!authContext) {
        throw new Error(`${useAuthContext.name} должен использоваться внутри ${AuthContext.Provider.name}`);
    }

    return authContext;
};
