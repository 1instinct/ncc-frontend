import React from "react";
import Head from "next/head";
import { Doc } from "../../content/conservancy/types";
import { site } from "../../content/conservancy/site";
import { DocBody } from "./DocBody";
import { DraftNotice } from "./DraftNotice";

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });

interface DocPageProps {
  doc: Doc;
  notes?: string[];
  meta?: React.ReactNode;
  children?: React.ReactNode;
}

export const DocPage = ({ doc, notes, meta, children }: DocPageProps) => (
  <>
    <Head>
      <title>{`${doc.title} | ${site.name}`}</title>
      <meta name="description" content={doc.summary} />
      <meta property="og:title" content={doc.title} />
      <meta property="og:description" content={doc.summary} />
    </Head>
    <article className="mx-auto w-full max-w-3xl px-5 py-12 md:py-20">
      <header>
        {doc.eyebrow && (
          <p className="font-title-condensed text-sm uppercase tracking-widest text-brand">
            {doc.eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-title text-4xl leading-tight text-foreground md:text-5xl">
          {doc.title}
        </h1>
        <p className="mt-5 font-serif text-xl leading-relaxed text-muted-foreground">
          {doc.summary}
        </p>
        <div className="mt-4 text-sm text-muted-foreground">
          {meta}
          <span>Updated {formatDate(doc.updated)}</span>
        </div>
      </header>
      {doc.status === "draft" && (
        <div className="mt-8">
          <DraftNotice notes={notes} />
        </div>
      )}
      <div className="mt-12">
        <DocBody sections={doc.sections} />
      </div>
      {children}
    </article>
  </>
);
