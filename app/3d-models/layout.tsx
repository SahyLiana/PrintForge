import { RootLayoutProps } from "../types";
// import categoriesData from "@/app/data/categories.json";
//import { getAllCategories } from "../lib/categories";
//import NavLink from "../components/NavLink";
import CategoriesNav from "../components/CategoriesNav";
// import Link from "next/link";

export default function CategoryLayout({ children }: RootLayoutProps) {
  return (
    <div className="relative flex flex-col min-h-screen md:flex-row">
      {/* Responsive Navigation */}
      <CategoriesNav />

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:ml-64">{children}</main>
    </div>
  );
}
