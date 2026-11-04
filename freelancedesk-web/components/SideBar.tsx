import Link from "next/link";
import { useAuth } from "@/hook/auth/useAuth";
import LogoutButton from "./LogoutButton";
import {
    LayoutGridCircles,
    Users,
    FolderDot,
    UserRound
} from 'lucide-react';

const SideBar = () => {
    const { data: user } = useAuth();
    return (
        <>

            <aside className='bg-[#16213e] h-screen w-full overflow-hidden flex flex-col items-center justify-between'>
                <div className="space-y-10">
                    <div className="py-5 border-b">
                        <h2 className="font-bold text-xl text-white!">FreeLance Desck</h2>
                    </div>
                    <ul className="w-auto text-center font-medium p-4 md:p-0 mt-4">
                        <li className="w-full py-3 hover:bg-white/30">
                            <Link href="/" className="w-full h-full text-white flex items-center gap-2" aria-current="page">
                                <LayoutGridCircles />
                                Dashboard
                            </Link>
                        </li>
                        <li className="w-full py-3 hover:bg-white/30">
                            <Link href="/clients" className=" text-heading flex items-center gap-2">
                                <Users />
                                Clienti
                            </Link>
                        </li>
                        <li className="w-full py-3 hover:bg-white/30">
                            <Link href="/projects" className="text-heading flex items-center gap-2">
                                <FolderDot />
                                Progetti
                            </Link>
                        </li>
                    </ul>

                </div>
                <ul className="w-full text-center font-medium p-4 mt-4">

                    <li className="w-full py-3 flex items-center gap-2">
                        <UserRound />
                        <span className="text-white!">{user?.name}</span>
                    </li>
                    {
                        user && (
                            <LogoutButton />
                        )
                    }
                </ul>
            </aside>

        </>
    )
}

export default SideBar
