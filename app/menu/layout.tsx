import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function MenuLayout({ children }: Props) {
  return (
    <div>

      <div className="bg-amber-500 text-white p-6 text-center">
        <h1 className="text-3xl font-bold">Restaurant Menu</h1>
      </div>

      <nav className="flex justify-center gap-6 p-4 bg-gray-100">
        <Link href="/menu">All</Link>
        <Link href="/menu/drinks">Drinks</Link>
        <Link href="/menu/desserts">Desserts</Link>
         </nav>

      <div className="container mx-auto">
        {children}
      </div>

    </div>
  );
}