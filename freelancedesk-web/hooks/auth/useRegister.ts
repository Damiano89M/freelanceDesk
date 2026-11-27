"use client";
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "../../services/auth";
import { User } from '@/types';

export function useRegister() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: ({ name, email, password, passwordConfirmation }: {
            name: string,
            email: string,
            password: string,
            passwordConfirmation: string
        }) => register(name, email, password, passwordConfirmation),
        onSuccess: (user: User) => {
            queryClient.setQueryData(["auth"], user);
            router.push("/");
        }
    })
}