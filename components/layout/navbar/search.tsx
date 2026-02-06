"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Form from "next/form";
import { useSearchParams } from "next/navigation";

export default function Search() {
  const searchParams = useSearchParams();

  return (
    <Form
      action="/search"
      className="w-max-[550px] relative w-full lg:w-80 xl:w-full"
    >
      <input
        key={searchParams?.get("q")}
        type="text"
        name="q"
        placeholder="Buscar productos..."
        autoComplete="off"
        defaultValue={searchParams?.get("q") || ""}
        className="text-md w-full rounded-full border border-[#2D2D2D]/10 bg-white px-4 py-2 text-[#2D2D2D] placeholder:text-[#2D2D2D]/40 md:text-sm focus:border-[#FFB5A7] focus:ring-1 focus:ring-[#FFB5A7] outline-none transition-all"
      />
      <div className="absolute right-0 top-0 mr-3 flex h-full items-center">
        <MagnifyingGlassIcon className="h-4 text-[#2D2D2D]/50" />
      </div>
    </Form>
  );
}

export function SearchSkeleton() {
  return (
    <form className="w-max-[550px] relative w-full lg:w-80 xl:w-full">
      <input
        placeholder="Buscar productos..."
        className="w-full rounded-full border border-[#2D2D2D]/10 bg-white px-4 py-2 text-sm text-[#2D2D2D] placeholder:text-[#2D2D2D]/40"
      />
      <div className="absolute right-0 top-0 mr-3 flex h-full items-center">
        <MagnifyingGlassIcon className="h-4 text-[#2D2D2D]/50" />
      </div>
    </form>
  );
}
