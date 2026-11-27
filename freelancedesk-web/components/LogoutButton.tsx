import { useLogout } from "@/hooks/auth/useLogout"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from 'lucide-react';
const LogoutButton = () => {
    const logoutMutation = useLogout();
    const router = useRouter();

    const handleLogout = () => {
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                router.replace("/login");
            },
        });
    };

    return (
        <div>
            <li className="w-full py-3 flex items-center gap-2 hover:bg-white/30">
                <LogOut />
                <Link
                    onClick={handleLogout}
                    href="#"
                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Logout</Link>
            </li>
        </div>
    )
}

export default LogoutButton
