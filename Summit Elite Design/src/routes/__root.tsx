import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="text-5xl font-medium text-foreground">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          The page you're looking for has moved or no longer exists.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-ember">Return home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold text-foreground">Something didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try refreshing the page.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-ember">Try again</button>
          <a href="/" className="btn-outline-navy">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Summit Roofing Solutions — Premium Roofing Built To Last" },
      { name: "description", content: "Licensed, insured & certified roofing experts. Residential, commercial, storm damage & emergency roof repair with lifetime warranties. Free inspection." },
      { name: "author", content: "Summit Roofing Solutions" },
      { name: "theme-color", content: "#141b2e" },
      { property: "og:title", content: "Summit Roofing Solutions — Premium Roofing Built To Last" },
      { property: "og:description", content: "Licensed, insured & certified roofing experts. Residential, commercial, storm damage & emergency roof repair with lifetime warranties. Free inspection." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Summit Roofing Solutions" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Summit Roofing Solutions — Premium Roofing Built To Last" },
      { name: "twitter:description", content: "Licensed, insured & certified roofing experts. Residential, commercial, storm damage & emergency roof repair with lifetime warranties. Free inspection." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4f909ac8-acef-4961-9c84-cbf595c95eaa/id-preview-4876c81e--6d8c505f-f800-40ca-ae6b-71cbb8623426.lovable.app-1783695362361.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4f909ac8-acef-4961-9c84-cbf595c95eaa/id-preview-4876c81e--6d8c505f-f800-40ca-ae6b-71cbb8623426.lovable.app-1783695362361.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RoofingContractor",
          name: "Summit Roofing Solutions",
          image: "/favicon.ico",
          telephone: "+1-555-010-7663",
          email: "hello@summitroofing.example",
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1200 Ridgeline Ave",
            addressLocality: "Denver",
            addressRegion: "CO",
            postalCode: "80202",
            addressCountry: "US",
          },
          areaServed: ["Denver", "Boulder", "Aurora", "Lakewood", "Centennial", "Golden"],
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1284" },
          openingHours: "Mo-Su 00:00-23:59",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
