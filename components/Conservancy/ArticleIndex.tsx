import React, { useState } from "react";
import Head from "next/head";
import { cn } from "@lib/utils";
import { articles } from "../../content/conservancy/articles";
import { Audience } from "../../content/conservancy/types";
import { site } from "../../content/conservancy/site";
import { ArticleCard } from "./ArticleCard";

const FILTERS: ("All" | Audience)[] = [
  "All",
  "Agencies",
  "Residents",
  "Neighbors"
];

export const ArticleIndex = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown =
    filter === "All"
      ? articles
      : articles.filter((a) => a.audiences.includes(filter));

  return (
    <>
      <Head>
        <title>{`Articles | ${site.name}`}</title>
        <meta
          name="description"
          content="Explainers, letters and updates on Newtown Creek for agencies, residents and neighbors."
        />
      </Head>
      <div className="mx-auto w-full max-w-6xl px-5 py-12 md:py-20">
        <p className="font-title-condensed text-sm uppercase tracking-widest text-brand">
          From the creek
        </p>
        <h1 className="mt-3 font-title text-4xl text-foreground md:text-5xl">
          Articles
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground">
          Explainers, open letters and updates, written for the agencies,
          residents and neighbors who share Newtown Creek.
        </p>
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by audience"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === f
                  ? "border-brand bg-brand text-primary-foreground"
                  : "border-border text-foreground hover:border-brand"
              )}
            >
              {f === "All" ? "All" : `For ${f.toLowerCase()}`}
            </button>
          ))}
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
