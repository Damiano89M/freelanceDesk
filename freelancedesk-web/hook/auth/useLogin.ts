"use client";
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../../services/auth";
import { User } from '@/types';

export function useLogin() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: ({ email, password }: {
            email: string,
            password: string
        }) => login(email, password),

        onSuccess: (user: User) => {
            queryClient.setQueryData( ["auth"], user );
            router.push("/");
        },
    })
}
