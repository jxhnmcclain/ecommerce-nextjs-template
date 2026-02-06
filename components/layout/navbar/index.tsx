import CartModal from "components/cart/modal";
import OpenCart from "components/cart/open-cart";
import LogoSquare from "components/logo-square";
import { getMenu } from "lib/shopify";
import { Menu } from "lib/shopify/types";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";
const { SITE_NAME } = process.env;

export async function Navbar() {
  const menu = await getMenu("next-js-frontend-header-menu");

  return (
    <div className="sticky top-4 z-50 px-4 lg:px-6">
      <nav className="relative flex items-center justify-between p-4 lg:px-8 bg-white/40 backdrop-blur-xl rounded-full border border-white/50 shadow-soft">
        <div className="block flex-none md:hidden">
          <Suspense fallback={null}>
            <MobileMenu menu={menu} />
          </Suspense>
        </div>
        <div className="flex w-full items-center">
          <div className="flex w-full md:w-1/3">
            <Link
              href="/"
              prefetch={true}
              className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6 cursor-hover group"
            >
              <div className="transition-transform group-hover:scale-110 group-hover:rotate-3 duration-300">
                <LogoSquare />
              </div>
              <div className="ml-2 flex-none text-sm font-display font-black uppercase md:hidden lg:block text-[#4A4A4A] group-hover:text-[#FFB5A7] transition-colors">
                {SITE_NAME}
              </div>
            </Link>
            {menu.length ? (
              <ul className="hidden gap-6 text-sm md:flex md:items-center">
                {menu.map((item: Menu) => (
                  <li key={item.title}>
                    <Link
                      href={item.path}
                      prefetch={true}
                      className="text-[#4A4A4A]/70 underline-offset-4 hover:text-[#FFB5A7] hover:underline font-medium transition-all duration-300 cursor-hover hover:scale-105 inline-block"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="hidden justify-center md:flex md:w-1/3">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div>
          <div className="flex justify-end md:w-1/3">
            <Suspense fallback={<OpenCart />}>
              <CartModal />
            </Suspense>
          </div>
        </div>
      </nav>
    </div>
  );
}
