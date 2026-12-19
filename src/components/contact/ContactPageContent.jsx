"use client";

import React from "react";
import ContactHero from "./ContactHero";
import ContactChannels from "./ContactChannels";
import ContactForm from "./ContactForm";
import ContactLocation from "./ContactLocation";
import ContactFaq from "./ContactFaq";
import ContactFinalCta from "./ContactFinalCta";

export default function ContactPageContent() {
  return (
    <div className="w-full bg-white text-slate-900 font-sans selection:bg-[#253664] selection:text-white">
      {/* 1. Hero Section matching SealForge design system */}
      <ContactHero />

      {/* 2. Direct Channels (Phone, Email, Registered Office) */}
      <ContactChannels />

      {/* 3. Interactive Technical RFQ & Datasheet Selection Form */}
      <ContactForm />

      {/* 4. Visit SealForge (Mumbai Works & Directions) */}
      <ContactLocation />

      {/* 5. Frequently Asked Technical Questions */}
      <ContactFaq />

      {/* 6. Have an Application to Solve? Let's Talk Engineering. */}
      <ContactFinalCta />
    </div>
  );
}
