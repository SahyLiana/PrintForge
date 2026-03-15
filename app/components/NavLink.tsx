import Link from "next/link";
import type { NavLinkProps } from "../types";

export default function NavLink({ href, children, isActive }: NavLinkProps) {
  return (
    <li className="text-sm uppercase">
      <Link
        href={href}
        className={`px-4 py-2 hover:text-orange-600 ${isActive ? "text-orange-600" : "text-gray-700"}  transition-colors rounded-md cursor-pointer`}
      >
        {children}
      </Link>
    </li>
  );
}
