import React from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight, Binoculars, Landmark, Sprout, Users } from "lucide-react";
import { buttonVariants } from "@components/ui";
import { cn } from "@lib/utils";
import { articles } from "../../content/conservancy/articles";
import { site } from "../../content/conservancy/site";
import { ArticleCard } from "./ArticleCard";

const PILLARS = [
  {
    icon: Binoculars,
    title: "Watch",
    text: "A steady presence on the water, logging conditions after every storm and season.",
    href: "/conservation"
  },
  {
    icon: Landmark,
    title: "Inform",
    text: "Plain-language explainers on the Superfund cleanup, the sewer overflow tunnel and every comment period.",
    href: "/articles"
  },
  {
    icon: Users,
    title: "Connect",
    text: "Agencies, residents and creek-side businesses at the same table, between meetings as well as at them.",
    href: "/crm"
  },
  {
    icon: Sprout,
    title: "Restore",
    text: "Cleanups, habitat pilots and public access, with partners and the right permits.",
    href: "/conservation"
  }
];

const FACTS = [
  { value: "2010", label: "Listed as a federal Superfund site" },
  { value: "Brooklyn + Queens", label: "The creek forms their border" },
  { value: "50M gal", label: "Planned sewer overflow storage tunnel" }
];

export const ConservancyHome = () => (
  <>
    <Head>
      <title>{`${site.name}: ${site.tagline}`}</title>
      <meta name="description" content={site.description} />
      <meta property="og:title" content={site.name} />
      <meta property="og:description" content={site.description} />
    </Head>

    <section className="relative overflow-hidden bg-brand text-primary-foreground">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-40 w-full opacity-20"
      >
        <path
          d="M0 120 C 200 60, 320 180, 520 120 S 860 40, 1000 110 S 1150 160, 1200 120 V200 H0Z"
          fill="currentColor"
        />
        <path
          d="M0 160 C 220 110, 360 200, 560 160 S 900 100, 1040 150 S 1160 180, 1200 160 V200 H0Z"
          fill="currentColor"
        />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-32">
        <p className="font-title-condensed text-sm uppercase tracking-[0.3em] opacity-80">
          A not-for-profit on the water
        </p>
        <h1 className="mt-4 max-w-4xl font-title text-4xl leading-tight md:text-6xl">
          Newtown Creek deserves people who show up for it every day.
        </h1>
        <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed opacity-90">
          {site.description}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/manifesto"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-background text-foreground no-underline hover:bg-background/90"
            )}
          >
            Read the manifesto
          </Link>
          <Link
            href="/articles"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-primary-foreground bg-transparent text-primary-foreground no-underline hover:bg-primary-foreground/10"
            )}
          >
            Latest articles
          </Link>
        </div>
      </div>
    </section>

    <section
      aria-label="The creek at a glance"
      className="border-b border-border"
    >
      <dl className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
        {FACTS.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd className="mt-1 font-title text-title-lg text-foreground">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="font-title text-title-xl text-foreground">What we do</h2>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, text, href }) => (
          <li key={title}>
            <Icon className="h-8 w-8 text-brand" aria-hidden="true" />
            <h3 className="mt-4 font-title text-title-md text-foreground">
              {title}
            </h3>
            <p className="mt-2 font-serif text-base leading-relaxed text-muted-foreground">
              {text}
            </p>
            <Link
              href={href}
              className="mt-3 inline-flex items-center gap-1 text-brand"
            >
              Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-title text-title-xl text-foreground">
            From the creek
          </h2>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1 text-brand"
          >
            All articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-title text-title-xl text-foreground">
            How we are organized
          </h2>
          <p className="mt-4 font-serif text-lg leading-relaxed text-muted-foreground">
            Our draft charter sets out our mission, purposes and governance,
            with commitments to nonpartisanship, transparency and safety on the
            water.
          </p>
          <Link
            href="/charter"
            className="mt-4 inline-flex items-center gap-1 text-brand"
          >
            Read the charter{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div>
          <h2 className="font-title text-title-xl text-foreground">
            Get involved
          </h2>
          <p className="mt-4 font-serif text-lg leading-relaxed text-muted-foreground">
            Volunteer for the creek watch, tell us what you see, or bring your
            agency or business to the table.
          </p>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className={cn(buttonVariants(), "mt-6 no-underline")}
            >
              Email us
            </a>
          ) : (
            <Link
              href="/articles/creek-watch-volunteers"
              className={cn(buttonVariants(), "mt-6 no-underline")}
            >
              Join the creek watch
            </Link>
          )}
        </div>
      </div>
    </section>
  </>
);
