import { Suspense } from "react";
import { io } from "next/cache";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center font-sans">
      <h1 className="text-3xl font-semibold tracking-tight">
        Finance &amp; Controlling
      </h1>
      <Suspense fallback={<p className="text-lg">&nbsp;</p>}>
        <Today />
      </Suspense>
    </main>
  );
}

async function Today() {
  // Ohne io() würde das Datum beim Build in die statische Shell eingefroren.
  await io();
  const today = new Intl.DateTimeFormat("de-DE", {
    dateStyle: "full",
    timeZone: "Europe/Berlin",
  }).format(new Date());

  return <p className="text-lg text-zinc-600 dark:text-zinc-400">{today}</p>;
}
