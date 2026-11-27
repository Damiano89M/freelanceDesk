
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/auth/useAuth";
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
    // Redirect se la query è finita senza utente (401 o qualsiasi errore di auth)
    if (!isPending && (isError || !user)) {
      router.replace("/login");
    }
  }, [isPending, isError, user, router]);

  // Non renderizzare nulla di protetto finché non sappiamo chi è l'utente
  if (isPending || isError || !user) {
    return <p>Verifica autenticazione...</p>;
  }

  return (
    <div className="min-h-screen">
      {/* Sidebar fissa a sinistra */}
      <aside className="fixed inset-y-0 left-0 w-60 border-r bg-white overflow-y-auto">
        <SideBar />
      </aside>

      {/* Contenuto: spostato a destra della larghezza della sidebar */}
      <main className="ml-60 min-h-screen p-4">
        {children}
      </main>
    </div>
  );
}
