import Link from "next/link";

const SideBar = () => {
    return (
        <>

            <aside className='border h-150 w-full rounded-xl overflow-hidden flex flex-col items-center'>
                <ul className="w-full text-center font-medium p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                    <li className="border w-full py-3">
                        <Link href="/" className="block py-2 px-3 text-white bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Dashboard</Link>
                    </li>
                    <li className="border w-full py-3">
                        <Link href="/clients" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Clients</Link>
                    </li>
                </ul>
            </aside>

        </>
    )
}

export default SideBar
