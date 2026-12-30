const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: "Luca Technologies",
  legalName: "Luca Technologies",
  tagline:
    "Security cameras, Wi-Fi, and technology installation for homes and businesses in Doylestown, PA and across Bucks and Montgomery counties.",
  shortDescription:
    "Security and technology installation for homes and businesses.",
  phone: "445-205-4958",
  phoneHref: "tel:+14452054958",
  email: "jluca@jgltechnologies.com",
  emailHref: "mailto:jluca@jgltechnologies.com",
  url: siteUrl,
  logo: {
    src: "/images/logo.png",
    width: 750,
    height: 200,
    alt: "Luca Technologies",
  },
  /**
   * Web3Forms access key (public by design; it can only send mail to the inbox
   * it was created for). While empty, the contact form uses `/api/contact`.
   */
  web3formsAccessKey: "bf01ad90-6530-4420-b611-e100ca317aa6",
  serviceAreaLabel: "Doylestown, PA and surrounding communities",
  address: {
    region: "PA",
    locality: "Doylestown",
    postalCode: "18901",
    country: "US",
  },
  hours: {
    weekdays: "By appointment",
    saturday: "By appointment",
    sunday: "Closed",
    summary: "Monday–Saturday by appointment, closed Sunday",
    schema: ["Mo-Sa ByAppointment"],
  },
  social: {
    facebook: "#",
    instagram: "#",
    google: "#",
  },
  cta: {
    primary: "Get a Free Estimate",
    secondary: "Explore Our Services",
    contactHeading: "Tell us about your project",
  },
  hero: {
    lead: "Local installation and support",
    headline: "Making your home safer by making it smarter",
    supporting:
      "Security cameras, Wi-Fi, smart locks, and displays for homes, offices, storefronts, and managed properties.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
