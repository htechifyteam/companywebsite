import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND, COPY, LOCATION, VISIBLE_PROJECTS, VISIBLE_REVIEWS } from "./config";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";

const Contact = lazy(() => import("./components/Contact").then((module) => ({ default: module.Contact })));
const Footer = lazy(() => import("./components/Footer").then((module) => ({ default: module.Footer })));
const Services = lazy(() => import("./components/Services").then((module) => ({ default: module.Services })));
const Process = lazy(() => import("./components/Process").then((module) => ({ default: module.Process })));
const Projects = lazy(() => import("./components/Projects").then((module) => ({ default: module.Projects })));
const Reviews = lazy(() => import("./components/Reviews").then((module) => ({ default: module.Reviews })));
const Why = lazy(() => import("./components/Why").then((module) => ({ default: module.Why })));
const FAQ = lazy(() => import("./components/FAQ").then((module) => ({ default: module.FAQ })));

function DeferredSection({ children, id }: { children: ReactNode; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setMounted(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setMounted(true);
      observer.disconnect();
    }, { rootMargin: "900px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div id={id} ref={ref} className={`deferred-region${mounted ? " mounted" : ""}`}>
      {mounted && <Suspense fallback={<div className="deferred-loading" aria-hidden="true" />}>{children}</Suspense>}
    </div>
  );
}

const realReviews = VISIBLE_REVIEWS.filter((review) => !review.isPlaceholder);
const averageRating =
  realReviews.length > 0
    ? realReviews.reduce((sum, review) => sum + review.rating, 0) / realReviews.length
    : undefined;

export default function App() {
  const sections = {
    projects: VISIBLE_PROJECTS.length > 0,
    reviews: VISIBLE_REVIEWS.length > 0,
  };

  return (
    <>
      {averageRating !== undefined && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: BRAND.name,
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: averageRating.toFixed(1),
                reviewCount: realReviews.length,
                bestRating: 5,
                worstRating: 1,
              },
            }),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: BRAND.name,
            url: window.location.origin,
            address: LOCATION.addressText,
            email: BRAND.email,
            telephone: `+${BRAND.whatsapp}`,
            sameAs: [`https://wa.me/${BRAND.whatsapp}`],
          }),
        }}
      />
      <Nav sections={sections} />
      <main>
        <Hero hasProjects={sections.projects} />
        <div className="service-strip" aria-label="Our services">
          {COPY.serviceStrip.map((service, index) => (
            <span className="strip-item" key={service}>{index > 0 && <span aria-hidden="true">·</span>}{service}</span>
          ))}
        </div>
        <DeferredSection id="services"><Services /></DeferredSection>
        <DeferredSection id="process"><Process /></DeferredSection>
        {sections.projects && <DeferredSection id="projects"><Projects /></DeferredSection>}
        {sections.reviews && <DeferredSection id="reviews"><Reviews /></DeferredSection>}
        <DeferredSection id="why"><Why /></DeferredSection>
        <DeferredSection id="faq"><FAQ /></DeferredSection>
        <DeferredSection id="contact"><Contact /></DeferredSection>
      </main>
      <DeferredSection><Footer /></DeferredSection>
    </>
  );
}
