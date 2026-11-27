'use client';
import { useLogin } from '../../../hooks/auth/useLogin';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const inputClass =
    'w-full rounded-md border border-[#d9d7cf] bg-white px-3.5 py-3 text-base text-[#16213e] placeholder:text-[#9a9caa] focus:border-[#2f4bd8] focus:outline-2 focus:outline-offset-1 focus:outline-[#2f4bd8]'

const labelClass = 'text-sm font-semibold'

const Page = () => {
    const loginMutation = useLogin();
    const router = useRouter();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        loginMutation.mutate({ email, password, });

    };


    return (
        <main className="grid min-h-screen grid-cols-1 bg-[#f6f5f1] text-[#16213e] md:grid-cols-[5fr_7fr]">
            <aside className="flex flex-col justify-center items-center gap-6 bg-[#16213e] p-6 text-[#f6f5f1] md:gap-0 md:p-10">

                <p className="m-0 text-[1.6rem] font-bold leading-[1.1] tracking-tight md:max-w-[14ch] md:text-5xl">
                    FreelanceDesk è il tuo compagno di lavoro ideale per gestire progetti, clienti e attività in modo efficiente.
                </p>
            </aside>

            <section className="flex items-center justify-center px-6 py-10">
                <form action="#" method="post" className="flex w-full max-w-md flex-col gap-4" onSubmit={handleSubmit}>
                    <h1 className="text-3xl font-bold tracking-tight">Accedi</h1>
                    <p className="mb-3 text-[#5d6275]">
                        Non hai un account?{' '}
                        <Link href="/register" className="font-semibold text-[#2f4bd8]">
                            Crea un account
                        </Link>
                    </p>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input id="email" name="email" type="email" autoComplete="email" placeholder="nome@esempio.it" required className={inputClass} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="password" className={labelClass}>Password</label>
                        <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required className={inputClass} />
                        <small className="text-xs text-[#5d6275]">Almeno 8 caratteri.</small>
                    </div>


                    <label className="flex items-start gap-2.5 text-sm leading-snug text-[#5d6275]">
                        <input type="checkbox" name="termini" required className="mt-0.5 size-4 accent-[#2f4bd8]" />
                        <span>
                            Accetto i{' '}
                            <a href="/termini" className="font-semibold text-[#2f4bd8]">termini di servizio</a> e la{' '}
                            <a href="/privacy" className="font-semibold text-[#2f4bd8]">privacy policy</a>.
                        </span>
                    </label>

                    <button
                        type="submit"
                        className="cursor-pointer rounded-md bg-[#2f4bd8] px-4 py-3.5 font-bold text-white hover:bg-[#2339b0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16213e]"
                    >
                        Accedi
                    </button>
                    {loginMutation.isError && (
                        <div className="text-red-500 text-sm mt-2">
                            {loginMutation.error instanceof Error ? loginMutation.error.message : 'Errore durante la registrazione.'}
                        </div>
                    )}
                    {loginMutation.isSuccess && (
                        <div className="text-green-500 text-sm mt-2">
                            Registrazione completata con successo! Puoi ora effettuare il login.
                        </div>
                    )}
                </form>
            </section>
        </main>
    )
}

export default Page