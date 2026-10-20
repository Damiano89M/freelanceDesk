
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hook/auth/useAuth";
import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: user, isPending, isError, error } = useAuth();

  useEffect(() => {
    if (isError) {
      // Se Laravel risponde 401, l'utente non è autenticato
      const status = (
        error as { response?: { status?: number } }
      )?.response?.status;

      if (status === 401) {
        router.replace("/login");
      }
    }
  }, [isError, error, router]);

  // Evita di mostrare la pagina prima di aver verificato la sessione
  /* if (isPending || isError || !user) {
    return <p>Verifica autenticazione...</p>;
  } */

  return (
    <>
      <NavBar />
      <main className="grid grid-cols-12 gap-4 px-4 pt-8">
        <div className="col-span-2 flex justify-center items-center">
          <SideBar />
        </div>
        <div className="col-span-10">
          {children}
        </div>
      </main>
    </>
  )
}
