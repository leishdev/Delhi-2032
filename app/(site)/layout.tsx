import { Suspense } from "react";
import { PageTransition } from "@/components/motion";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <a href="#main" className="t-subhead-strong sr-only z-50 rounded-[12px] bg-inverse px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Suspense>
        <SiteHeader />
      </Suspense>
      <PageTransition name="site-page">
        <main id="main" className="flex-1 pt-4">{children}</main>
      </PageTransition>
      <SiteFooter />
    </div>
  );
}
