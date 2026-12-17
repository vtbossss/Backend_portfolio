"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Command } from "@/lib/commands";
import { cn } from "@/lib/cn";

/**
 * Cmd/Ctrl+K palette built on the native <dialog> (focus trap, Esc and top layer for free).
 * Receives its commands as props so it holds no content itself.
 */
export function CommandMenu({ commands }: { commands: Command[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""}`.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const el = dialog.current;
        if (el?.open) el.close();
        else el?.showModal();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function run(command: Command | undefined) {
    if (!command) return;
    dialog.current?.close();
    if (/^https?:/.test(command.href)) window.open(command.href, "_blank", "noopener,noreferrer");
    else if (command.href.startsWith("mailto:")) window.location.href = command.href;
    else router.push(command.href);
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Open command menu"
        className="flex h-10 items-center sm:h-8 gap-2 rounded-md border border-border px-2.5 text-xs text-faint transition-colors hover:border-border-strong hover:text-fg"
      >
        <span className="hidden sm:inline">Search</span>
        <kbd className="font-mono">⌘K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Command menu"
        onClose={() => {
          setQuery("");
          setActive(0);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto mt-[15vh] w-[min(36rem,calc(100vw-2rem))] rounded-lg border border-border-strong bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-[2px]"
      >
        <input
          autoFocus
          role="combobox"
          aria-expanded
          aria-controls="command-list"
          aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Go to a page, product or link…"
          className="w-full border-b border-border bg-transparent px-4 py-3.5 text-base outline-none placeholder:text-faint"
        />
        <ul id="command-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
          {results.map((c, i) => (
            <li
              key={c.id}
              id={`cmd-${c.id}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => run(c)}
              className={cn(
                "flex cursor-pointer items-baseline justify-between gap-4 rounded-md px-3 py-2 text-sm",
                i === active && "bg-accent-soft",
              )}
            >
              <span>{c.label}</span>
              <span className="truncate font-mono text-xs text-faint">{c.hint ?? c.group}</span>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
