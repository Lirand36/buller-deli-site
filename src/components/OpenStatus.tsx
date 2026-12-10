"use client";

import { useEffect, useState } from "react";
import hours from "@/content/hours.json";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/open-status";

const DOT: Record<Status["state"], string> = {
  open: "bg-brand-yellow",
  "closing-soon": "bg-brand-yellow",
  closed: "bg-muted",
};

/** Renders nothing on the server and first paint, to avoid hydration mismatch. */
export default function OpenStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date(), hours));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex min-h-[1.5em] items-center gap-2.5" aria-live="polite">
      {status && (
        <>
          <span aria-hidden className={`inline-block size-[7px] rounded-full ${DOT[status.state]}`} />
          {status.text}
        </>
      )}
    </span>
  );
}
