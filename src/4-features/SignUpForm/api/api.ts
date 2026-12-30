import { useMutation } from '@tanstack/react-query';
import { signUpReq, type SignUpRequest } from '6-shared/api/auth';

export const useSignUpApi = () => {
    const { mutateAsync, isPending } = useMutation({
        mutationFn: (params: SignUpRequest) => signUpReq(params),
    });

    return { mutateAsync, isPending };
};
