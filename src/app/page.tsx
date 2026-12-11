import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Challenges from "@/components/Challenges";
import WhyUs from "@/components/WhyUs";
import HowWeHelp from "@/components/HowWeHelp";
import WhatWeBuild from "@/components/WhatWeBuild";
import Proof from "@/components/Proof";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { company, socialLinks } from "@/lib/data";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.brand,
  alternateName: ["Build Partner", company.domain],
  legalName: company.operator,
  url: `https://${company.domain}`,
  logo: `https://${company.domain}/logo.png`,
  email: company.email,
  telephone: `+1${company.phone.replace(/\D/g, "")}`,
  sameAs: socialLinks.map((s) => s.href),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: company.brand,
  alternateName: ["Build Partner", company.domain],
  url: `https://${company.domain}`,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Challenges />
        <WhyUs />
        <HowWeHelp />
        <WhatWeBuild />
        <Proof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
