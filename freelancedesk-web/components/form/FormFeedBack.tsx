
import type { UseMutationResult } from "@tanstack/react-query";
import { getErrorMessage } from "@/lib/errorMessage";

type FormFeedbackProps = {
    mutation: {
        isSuccess: boolean;
        isError: boolean;
        error: unknown;
    };
    successMessage?: string;
    errorMessage?: string;
};

export function FormFeedback({
    mutation,
    successMessage = "Operazione completata con successo",
    errorMessage = "Qualcosa è andato storto",
}: FormFeedbackProps) {
    if (mutation.isSuccess) {
        return (
            <p role="status" className="mt-2 text-sm text-green-500">
                {successMessage}
            </p>
        );
    }

    if (mutation.isError) {
        return (
            <p role="alert" className="mt-2 text-sm text-red-500">
                {getErrorMessage(mutation.error, errorMessage)}
            </p>
        );
    }

    return null;
}