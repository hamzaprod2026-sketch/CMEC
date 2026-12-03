import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./icons";
import { Footer } from "./Footer";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b"><div className="mx-auto max-w-4xl px-4 py-4"><Link to="/"><Logo /></Link></div></header>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
