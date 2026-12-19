import React from "react";
import Link from "next/link";
import { Article } from "../../content/conservancy/types";
import { formatDate } from "./DocPage";

export const AudienceTags = ({ audiences }: { audiences: string[] }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Written for">
    {audiences.map((a) => (
      <li
        key={a}
        className="rounded-full border border-border px-2.5 py-0.5 text-xs uppercase tracking-wider text-muted-foreground"
      >
        {a}
      </li>
    ))}
  </ul>
);

export const ArticleCard = ({ article }: { article: Article }) => (
  <article className="group relative flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md">
    <p className="font-title-condensed text-xs uppercase tracking-widest text-brand">
      {article.eyebrow}
      {article.status === "draft" && " · Draft"}
    </p>
    <h3 className="mt-2 font-title text-title-md text-foreground">
      <Link
        href={`/articles/${article.slug}`}
        className="text-foreground no-underline after:absolute after:inset-0 group-hover:text-brand"
      >
        {article.title}
      </Link>
    </h3>
    <p className="mt-3 flex-1 font-serif text-base leading-relaxed text-muted-foreground">
      {article.summary}
    </p>
    <div className="mt-5 flex flex-col items-start gap-3">
      <AudienceTags audiences={article.audiences} />
      <span className="text-xs text-muted-foreground">
        {formatDate(article.updated)}
      </span>
    </div>
  </article>
);
