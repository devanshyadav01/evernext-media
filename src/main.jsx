import { lazy, Suspense, useEffect } from "react";
import { createRoot } from "react-dom/client";
import Header from "./layout/Header.jsx";
import Footer from "./layout/Footer.jsx";
import FloatingControls from "./layout/FloatingControls.jsx";
import HomePage from "./pages/HomePage.jsx";
import { bindLayout } from "./interactions/layout.js";
import "./site.css";

const pages = {
  "/": HomePage,
  "/services": lazy(() => import("./pages/ServicesPage.jsx")),
  "/pr": lazy(() => import("./pages/PrPage.jsx")),
  "/work": lazy(() => import("./pages/WorkPage.jsx")),
  "/publications": lazy(() => import("./pages/PublicationsPage.jsx")),
  "/clients": lazy(() => import("./pages/ClientsPage.jsx")),
  "/about": lazy(() => import("./pages/AboutPage.jsx")),
  "/contact": lazy(() => import("./pages/ContactPage.jsx")),
  "/get-featured": lazy(() => import("./pages/GetFeaturedPage.jsx")),
};

function PageContent({ Page }) {
  useEffect(() => {
    const anchor = location.hash.slice(1);
    if (anchor) {
      try {
        document
          .getElementById(decodeURIComponent(anchor))
          ?.scrollIntoView({ behavior: "instant" });
      } catch {
        document
          .getElementById(anchor)
          ?.scrollIntoView({ behavior: "instant" });
      }
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("scroll-reveal");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    document
      .querySelectorAll(
        'main h2, main [data-testid^="pr-service-"], main [data-testid^="pillar-card-"]',
      )
      .forEach((element) => {
        if (element.getBoundingClientRect().top > window.innerHeight)
          observer.observe(element);
      });
    return () => observer.disconnect();
  }, [Page]);
  return <Page />;
}

function App() {
  const route = location.pathname.replace(/\/$/, "") || "/";
  const Page = pages[route] || HomePage;

  useEffect(() => {
    const controller = new AbortController();
    bindLayout(route, controller.signal);
    return () => controller.abort();
  }, [route]);

  return (
    <div className="grain relative overflow-x-clip">
      <Header />
      <FloatingControls />
      <Suspense fallback={<main className="min-h-screen" aria-busy="true" />}>
        <PageContent Page={Page} />
      </Suspense>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
