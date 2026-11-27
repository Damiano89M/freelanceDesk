import Link from "next/link";

interface DetailsButtonProps {
    href: string;
}

const DetailsButton = ({ href }: DetailsButtonProps) => {
  return (
    <>
      <Link href={href} className="bg-blue-500 text-white px-4 py-2 cursor-pointer hover:bg-blue-600 rounded shadow-lg">
        Dettagli
      </Link>
    </>
  )
}
export default DetailsButton
