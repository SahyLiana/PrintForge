"use client";
import Link from "next/link";
// import PFLogoIcon from "@/public/printforge-logo-icon.svg";
// import PFLogo from "@/public/printforge-logo.svg";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="flex justify-between px-4 py-3">
      <Link href="/" className="text-gray-800 text-4xl">
        Print
      </Link>
      <nav>
        <ul className="flex gap-3 items-center text-gray-800">
          <li className="  py-1 ">
            <NavLink
              href="/3d-models"
              isActive={pathname.startsWith("/3d-models")}
            >
              3D Models
            </NavLink>
          </li>
          <li>
            <NavLink href="/about" isActive={pathname === "/about"}>
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
