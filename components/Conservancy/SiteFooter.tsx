import React from "react";
import Link from "next/link";
import { nav, site } from "../../content/conservancy/site";
import { CreekMark } from "./CreekMark";

export const SiteFooter = () => (
  <footer className="mt-auto border-t border-border bg-secondary/40">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
      <div>
        <div className="flex items-center gap-3">
          <CreekMark className="h-8 w-8 text-brand" />
          <span className="font-title text-title-sm uppercase tracking-widest">
            {site.name}
          </span>
        </div>
        <p className="mt-4 max-w-xs font-serif text-base leading-relaxed text-muted-foreground">
          {site.tagline}. A not-for-profit organization in Brooklyn and Queens,
          New York.
        </p>
      </div>
      <nav aria-label="Footer">
        <h2 className="font-title-condensed text-sm uppercase tracking-wider text-muted-foreground">
          Explore
        </h2>
        <ul className="mt-4 space-y-2">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-foreground hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2 className="font-title-condensed text-sm uppercase tracking-wider text-muted-foreground">
          Get in touch
        </h2>
        <ul className="mt-4 space-y-2">
          {site.email ? (
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-foreground hover:text-brand"
              >
                {site.email}
              </a>
            </li>
          ) : (
            <li className="text-muted-foreground">Contact email coming soon</li>
          )}
          {site.instagram && (
            <li>
              <a
                href={site.instagram}
                className="text-foreground hover:text-brand"
              >
                Instagram
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
    <div className="border-t border-border px-5 py-4 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} {site.name}
    </div>
  </footer>
);
