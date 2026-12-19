import React from "react";
import { Block, Section } from "../../content/conservancy/types";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const BlockView = ({ block }: { block: Block }) => {
  switch (block.kind) {
    case "p":
      return <p>{block.text}</p>;
    case "h3":
      return <h3 className="font-title text-title-md">{block.text}</h3>;
    case "list": {
      const items = block.items.map((item) => <li key={item}>{item}</li>);
      return block.ordered ? (
        <ol className="list-decimal space-y-2 pl-6">{items}</ol>
      ) : (
        <ul className="list-disc space-y-2 pl-6">{items}</ul>
      );
    }
    case "quote":
      return (
        <blockquote className="border-l-4 border-brand pl-4 italic">
          {block.text}
          {block.cite && (
            <footer className="mt-2 not-italic">— {block.cite}</footer>
          )}
        </blockquote>
      );
    case "callout":
      return (
        <div className="rounded-lg bg-secondary/60 p-5">
          <p className="font-title-condensed uppercase tracking-wider">
            {block.title}
          </p>
          <p className="mt-2">{block.text}</p>
        </div>
      );
    case "sources":
      return (
        <ul className="space-y-1 font-body-bold text-base">
          {block.items.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-brand underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      );
  }
};

export const DocBody = ({ sections }: { sections: Section[] }) => (
  <div className="space-y-12">
    {sections.map((section) => (
      <section key={section.heading} aria-labelledby={slugify(section.heading)}>
        <h2
          id={slugify(section.heading)}
          className="font-title text-title-lg text-foreground"
        >
          {section.heading}
        </h2>
        <div className="mt-4 space-y-4 font-serif text-lg leading-relaxed text-foreground/90">
          {section.blocks.map((block, i) => (
            <BlockView key={i} block={block} />
          ))}
        </div>
      </section>
    ))}
  </div>
);
