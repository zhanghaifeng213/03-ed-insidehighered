"use client";

import { useState } from "react";
import { IHE_ORIGIN } from "./data";

// Search UI: the backend index is source-site infrastructure, so submitting
// opens the same query on insidehighered.com.
export function SearchPage() {
  const [query, setQuery] = useState("");

  return (
    <main className="overflow-hidden">
      <h1 className="sr-only">Search</h1>
      <div className="mx-auto max-w-screen-2xl px-3 py-8 md:px-12 xl:px-[60px]">
        <div className="mx-auto max-w-[857px]">
          <form
            className="flex flex-col gap-3 rounded-md border border-[#d9d9d9] bg-white p-4 md:flex-row md:items-center"
            onSubmit={(event) => {
              event.preventDefault();
              if (!query.trim()) return;
              // The search index lives on the source site; hand off the query.
              // eslint-disable-next-line @next/next/no-location-assign-relative-destination
              window.location.href = `${IHE_ORIGIN}/search?search_api_fulltext=${encodeURIComponent(query.trim())}`;
            }}
          >
            <input
              type="search"
              name="search_api_fulltext"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              aria-label="Search"
              className="min-w-0 flex-1 rounded-md border border-[#d9d9d9] px-4 py-2.5 text-base text-[#333333] outline-none focus:border-[#ee7523]"
            />
            <div className="font-arial flex items-center gap-3 text-sm text-[#868686]">
              <span className="font-bold uppercase">Sort by</span>
              <span className="rounded border border-[#d9d9d9] px-2 py-0.5">Relevance</span>
              <span>Order</span>
              <span className="rounded border border-[#d9d9d9] px-2 py-0.5">Desc</span>
            </div>
            <button
              type="submit"
              className="rounded-lg border border-[#d9d9d9] bg-[#333333] px-5 py-2.5 font-arial text-[15px] font-semibold text-white transition-all hover:border-[#ee7523] hover:opacity-95"
            >
              Search
            </button>
          </form>

          <h5 className="font-arial m-0 mt-16 text-center text-xl font-semibold text-[#868686]">
            No Results. Enter Keywords Above.
          </h5>
        </div>
      </div>
    </main>
  );
}
