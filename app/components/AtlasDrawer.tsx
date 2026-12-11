"use client";

import { useEffect } from "react";
import type { Lang } from "@/lib/i18n";
import type { AtlasCountry } from "@/lib/atlas-types";

const fmt = (n: number, lang: Lang) => n.toLocaleString(lang === "fr" ? "fr-FR" : "en-US");

function host(url: string): string {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function AtlasDrawer({
  country,
  lang,
  onClose,
}: {
  country: AtlasCountry | null;
  lang: Lang;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!country) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [country, onClose]);

  if (!country) return null;
  const fr = lang === "fr";

  return (
    <>
      <div className="fixed inset-0 z-[1100] bg-c-text/40 backdrop-blur-[2px]" onClick={onClose} />
      <aside className="fixed right-0 top-0 z-[1101] flex h-[100dvh] w-full max-w-xl flex-col border-l border-c-border bg-c-surface shadow-2xl">
        <header className="flex items-start justify-between gap-4 border-b border-c-border px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl leading-none">{country.flag}</span>
            <h2 className="text-xl font-semibold tracking-tight">{country.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-c-border px-2.5 py-1 text-sm text-c-text-muted hover:bg-c-surface-2"
            aria-label={fr ? "Fermer" : "Close"}
          >
            ✕
          </button>
        </header>

        <div className="grid grid-cols-3 gap-3 border-b border-c-border bg-c-surface-2/40 px-6 py-4">
          <Stat
            label={fr ? "Autorités réglementaires" : "Regulatory authorities"}
            value={fmt(country.authorities.length, lang)}
          />
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-c-text-subtle">
            {fr ? "Autorités réglementaires suivies" : "Regulatory authorities monitored"}
          </h3>
          {country.authorities.length === 0 ? (
            <p className="text-sm text-c-text-muted">
              {fr
                ? "Couvert par les textes officiels et les sources régionales."
                : "Covered through official texts and regional sources."}
            </p>
          ) : (
            <ul className="space-y-2">
              {country.authorities.map((a) => (
                <li
                  key={a.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-c-border bg-c-surface px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{a.name}</div>
                    {a.acronym ? <div className="text-[11px] text-c-text-subtle">{a.acronym}</div> : null}
                  </div>
                  {a.website ? (
                    <a
                      href={a.website.startsWith("http") ? a.website : `https://${a.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 rounded-md border border-c-border px-2 py-1 text-[11px] font-medium text-c-text-muted hover:border-c-brand hover:text-c-brand"
                    >
                      {host(a.website)} ↗
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-c-surface px-3 py-2 ring-1 ring-c-border">
      <div className="text-[10px] uppercase tracking-wider text-c-text-subtle">{label}</div>
      <div className="mt-0.5 text-lg font-semibold tabular-nums">{value}</div>
    </div>
  );
}
