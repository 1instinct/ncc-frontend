import React from "react";

export const DraftNotice = ({ notes }: { notes?: string[] }) => (
  <aside
    aria-label="Draft notice"
    className="rounded-lg border border-dashed border-brand/60 bg-brand/5 p-4 font-serif text-base leading-relaxed text-foreground"
  >
    <p className="font-title-condensed uppercase tracking-wider text-brand">
      Working draft
    </p>
    <p className="mt-1">
      This text is a starting point for the board and director to edit. Anything
      in [brackets] still needs to be filled in or confirmed.
    </p>
    {notes && notes.length > 0 && (
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    )}
  </aside>
);
