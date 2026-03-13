import Link from "next/link";
import PFLogoIcon from "@/public/printforge-logo-icon.svg";
import PFLogo from "@/public/printforge-logo.svg";

export default function Navbar() {
  return (
    <header className="flex justify-between px-4 py-3">
      <Link href="/" className="text-gray-800 text-4xl">
        Print
      </Link>
      <nav>
        <ul className="flex gap-3 items-center text-gray-800">
          <li className="text-orange-500 border-b-2 py-1 border-amber-600">
            <Link href="/3d-models">3D Models</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
