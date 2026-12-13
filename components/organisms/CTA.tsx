"use client";

import { useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { PROFESSIONAL_LINKS } from "@/config/links";
import type { Dictionary } from "@/i18n/types";
import { AnimatedSection } from "../atoms/AnimatedSection";
import { Button } from "../atoms/Button";
import { SectionContainer } from "../atoms/SectionContainer";
import { Typography } from "../atoms/Typography";
import { SmartEmailButton } from "../molecules/SmartEmailButton";

interface CTAProps {
   dict: Dictionary;
   home?: boolean;
   projectTitle?: string;
   projectCtaHighlight?: string;
   bg?: string;
}

export const CTA = ({
   dict,
   home = false,
   projectTitle,
   projectCtaHighlight,
   bg,
}: CTAProps) => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   const description = home
      ? dict.cta.home.description
      : projectCtaHighlight ||
        (projectTitle
           ? dict.cta.projectDescription.replace("{project}", projectTitle)
           : dict.cta.description);

   const emailAction = (
      <SmartEmailButton
         label={dict.hero.actions.email}
         menuLabels={dict.hero.actions.emailMenu}
         variant={home ? "primary" : "outline"}
         align="right"
         direction="down"
         checkmarkClassName={home ? "text-primary-contrast" : "text-primary"}
         className="w-auto lg:w-full"
         buttonClassName="lg:w-full"
         onOpenChange={setIsMenuOpen}
      />
   );

   const linkedinAction = (
      <a
         href={PROFESSIONAL_LINKS.linkedin}
         target="_blank"
         rel="noopener noreferrer"
         className={
            home
               ? "inline-flex w-auto lg:w-full items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-control border border-subtle bg-page/50 text-primary font-bold text-sm sm:text-base leading-none hover:bg-page/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
               : "w-auto lg:w-full"
         }
      >
         {home ? (
            <>
               <FaLinkedin aria-hidden="true" className="size-4 sm:size-5" />
               {dict.hero.actions.linkedin}
            </>
         ) : (
            <Button
               variant="primary"
               className="w-full px-5! xs:px-8! bg-[#0A66C2] hover:bg-[#084a8c] border-[#0A66C2] text-primary-contrast animate-glow motion-reduce:animate-none"
               icon={<FaLinkedin className="size-5 text-primary-contrast" />}
            >
               {dict.cta.actions.talk}
            </Button>
         )}
      </a>
   );

   return (
      <SectionContainer
         id={home ? "contact" : undefined}
         className={`${bg ?? "bg-page"} transition-all duration-300 ${isMenuOpen ? "z-100" : "z-10"}`}
         paddingY="py-12 xs:py-16 lg:py-30"
         innerClassName="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 xs:gap-10 md:gap-24"
      >
         {/* Text — fades in from left */}
         <AnimatedSection
            variant="fade-right"
            duration="duration-700"
            className="flex flex-col gap-4 max-w-4xl text-left"
         >
            <Typography variant="section">
               {home ? dict.cta.home.title : dict.cta.title}
            </Typography>
            <Typography variant="body" className="opacity-90 text-pretty">
               {description}
            </Typography>
         </AnimatedSection>

         {/* Buttons — fades in from right with delay */}
         <AnimatedSection
            variant="fade-left"
            delay={150}
            duration="duration-700"
            className="flex flex-wrap lg:flex-col items-center lg:items-stretch gap-3 xs:gap-4 w-full lg:w-fit lg:min-w-55"
         >
            {home ? (
               <>
                  {emailAction}
                  {linkedinAction}
               </>
            ) : (
               <>
                  {linkedinAction}
                  {emailAction}
               </>
            )}
         </AnimatedSection>
      </SectionContainer>
   );
};
