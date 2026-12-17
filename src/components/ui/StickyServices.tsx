import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import "./StickyServices.css";

export interface StickyServiceItem {
  id: string;
  title: string;
  image: string;
  link: string;
}

const SERVICES: StickyServiceItem[] = [
  {
    id: "google-ads",
    title: "Google Ads",
    image:
      "https://vibe.filesafe.space/1796209961695962684/attachments/e5241ba2-7d16-4c7c-b9fc-070f6d7f34b8.png",
    link: "/services",
  },
  {
    id: "facebook-instagram-ads",
    title: "Facebook & Instagram Ads",
    image:
      "https://vibe.filesafe.space/1796209961695962684/assets/53dfdd0e-4143-4141-999e-9bef6f9e3878.jpg",
    link: "/services",
  },
  {
    id: "web-analytics-tag-tracking",
    title: "Web Analytics & Tag Tracking",
    image:
      "https://vibe.filesafe.space/1796209961695962684/assets/b62bc901-6293-4ce5-8de1-79c9f4f04521.jpg",
    link: "/services",
  },
  {
    id: "landing-page-cro",
    title: "Landing Page & CRO",
    image:
      "https://vibe.filesafe.space/1796209961695962684/assets/740aa5a0-3297-4593-8438-a41b60e37580.jpg",
    link: "/services",
  },
  {
    id: "website-development",
    title: "Website Development",
    image:
      "https://vibe.filesafe.space/1796209961695962684/assets/efa06d6c-df81-460c-92a0-2cba90947495.jpg",
    link: "/services",
  },
  {
    id: "seo-aeo-geo",
    title: "SEO, AEO & GEO",
    image:
      "https://vibe.filesafe.space/1796209961695962684/assets/4c158604-ad76-4ba4-98b7-4535325df329.jpg",
    link: "/services",
  },
];

export function StickyServices() {
  return (
    <section className="sticky-services" aria-label="Our Services - Stacked Showcase">
      <h2 className="sticky-services__heading">OUR SERVICES</h2>

      <div className="sticky-services__stack">
        {SERVICES.map((service, index) => (
          <article
            key={service.id}
            className="service-card"
            style={{ ["--card-index" as string]: index } as React.CSSProperties}
          >
            <div className="service-card__media">
              <img
                src={service.image}
                alt={service.title}
                loading={index === 0 ? "eager" : "lazy"}
                draggable={false}
                className="service-card__img"
              />
            </div>
            <div className="service-card__scrim" aria-hidden="true" />
            <div className="service-card__content">
              <h3 className="service-card__title">{service.title}</h3>
              <Link
                to={service.link as any}
                aria-label={`Explore ${service.title}`}
                className="service-card__arrow"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StickyServices;
