import { CTABanner, PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { Section } from "@/components/ui/Section";
import { residentialServices } from "@/config/services";
import { buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Smart Home & Security Installation Services in Doylestown, PA | Luca Technologies",
  description:
    "Residential services in Doylestown, PA — security cameras, video doorbells, smart locks, smart lighting, Wi-Fi and networking, smart home automation, home audio, and home theater. Also serving surrounding Bucks and Montgomery County communities.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Residential smart home security services"
        description="From security cameras, video doorbells, and smart locks to Wi-Fi, smart home automation, audio and speakers, and home theater, Luca Technologies installs and configures connected home technology for homeowners."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {residentialServices.map((service) => (
            <div key={service.id} id={service.slug}>
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </Section>
      <CTABanner flush />
    </>
  );
}
