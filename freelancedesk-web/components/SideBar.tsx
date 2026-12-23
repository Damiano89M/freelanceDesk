
'use client';

import Link from "next/link";
import { useAuth } from "@/hooks/auth/useAuth";
import LogoutButton from "./LogoutButton";
import { usePathname } from "next/navigation";

import {
    LayoutGrid,
    Users,
    FolderDot,
    UserRound,
    ListTodo,
    FileText 
} from 'lucide-react';

const SideBar = () => {

    const { data: user } = useAuth();

    const pathname = usePathname();

    return (
        <aside className="bg-[#16213e] h-screen w-full overflow-hidden flex flex-col items-center justify-between">
            <div className="space-y-10">

                <div className="py-5 border-b">
                    <h2 className="font-bold text-xl text-white!">
                        FreeLance Desk
                    </h2>
                </div>

                <ul className="w-auto text-center font-medium p-4 md:p-0 mt-4">

                    <li className="w-full py-3">
                        <Link
                            href="/"
                            className={`w-full h-full text-white flex items-center gap-2 p-2 rounded ${
                                pathname === '/' ? 'bg-white/30' : 'hover:bg-white/30'
                            }`}
                        >
                            <LayoutGrid />
                            Dashboard
                        </Link>
                    </li>

                    <li className="w-full py-3">
                        <Link
                            href="/clients"
                            className={`text-white flex items-center gap-2 p-2 rounded ${
                                pathname === '/clients' ? 'bg-white/30' : 'hover:bg-white/30'
                            }`}
                        >
                            <Users />
                            Clienti
                        </Link>
                    </li>

                    <li className="w-full py-3">
                        <Link
                            href="/projects"
                            className={`text-white flex items-center gap-2 p-2 rounded ${
                                pathname === '/projects' ? 'bg-white/30' : 'hover:bg-white/30'
                            }`}
                        >
                            <FolderDot />
                            Progetti
                        </Link>
                    </li>
                    <li className="w-full py-3">
                        <Link
                            href="/tasks"
                            className={`text-white flex items-center gap-2 p-2 rounded ${
                                pathname === '/tasks' ? 'bg-white/30' : 'hover:bg-white/30'
                            }`}
                        >
                            <ListTodo />
                            Tasks
                        </Link>
                    </li>
                    <li className="w-full py-3">
                        <Link
                            href="/quotes"
                            className={`text-white flex items-center gap-2 p-2 rounded ${
                                pathname === '/quotes' ? 'bg-white/30' : 'hover:bg-white/30'
                            }`}
                        >
                            <FileText />
                            Preventivi
                        </Link>
                    </li>
                    <li className="w-full py-3">
                        <Link
                            href="/invoices"
                            className={`text-white flex items-center gap-2 p-2 rounded ${
                                pathname === '/invoices' ? 'bg-white/30' : 'hover:bg-white/30'
                            }`}
                        >
                            <FileText />
                            Fatture
                        </Link>
                    </li>

                </ul>
            </div>

            <ul className="w-full text-center font-medium p-4 mt-4">

                <li className="w-full py-3 flex items-center gap-2">
                    <UserRound />
                    <span className="text-white">
                        {user?.name}
                    </span>
                </li>

                {user && <LogoutButton />}

            </ul>

        </aside>
    );
};

export default SideBar;
