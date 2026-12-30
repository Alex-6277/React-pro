import { api } from '../base';
import type { SignInRequest, SignResponse, SignUpRequest } from './types';

const authApi = api.extend((options) => ({ prefix: `${options.prefix}/auth` }));

export const signUpReq = (params: SignUpRequest) =>
    authApi
        .post<SignResponse>('register', {
            json: params,
        })
        .json()
        .catch((e) => {
            if (e?.data?.statusCode === 409 && e?.data?.message)
                e.message = `${e.data.message} (status=${e.data.statusCode})`;
            throw e;
        });

export const signInReq = (params: SignInRequest) =>
    authApi
        .post<SignResponse>('login', {
            json: params,
        })
        .json();
