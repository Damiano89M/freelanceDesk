'use client';

const LoadingTable = () => {


    return (
        <table className="w-full h-150 border-collapse border border-[#d9d7cf]">
            <thead>
                <tr className="bg-[#e0e0e0]">
                    <th className="border border-[#d9d7cf] px-4 py-2 text-left">Nome</th>
                    <th className="border border-[#d9d7cf] px-4 py-2 text-left">Company</th>
                    <th className="border border-[#d9d7cf] px-4 py-2 text-left">Email</th>
                    <th className="border border-[#d9d7cf] px-4 py-2 text-left">Phone</th>
                    <th className="border border-[#d9d7cf] px-4 py-2 text-left">Notes</th>
                </tr>
            </thead>
            <tbody>
                {
                    Array.from({ length: 10 }).map((_, index) => (
                        <tr key={index} className="animate-pulse">
                            <td className="border border-[#d9d7cf] bg-gray-400 px-4 py-2 ">&nbsp;</td>
                            <td className="border border-[#d9d7cf] bg-gray-400 px-4 py-2 ">&nbsp;</td>
                            <td className="border border-[#d9d7cf] bg-gray-400 px-4 py-2 ">&nbsp;</td>
                            <td className="border border-[#d9d7cf] bg-gray-400 px-4 py-2 ">&nbsp;</td>
                            <td className="border border-[#d9d7cf] bg-gray-400 px-4 py-2 ">&nbsp;</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}

export default LoadingTable
