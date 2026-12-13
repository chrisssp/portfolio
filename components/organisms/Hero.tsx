import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdDescription } from "react-icons/md";
import { PROFESSIONAL_LINKS } from "@/config/links";
import type { Dictionary } from "@/i18n/types";
import { SectionContainer } from "../atoms/SectionContainer";
import { Tooltip } from "../atoms/Tooltip";
import { Typography } from "../atoms/Typography";

interface HeroProps {
   dict: Dictionary;
}

export const Hero = ({ dict }: HeroProps) => {
   const profileImg = "/assets/images/profile/me.webp";
   const actionClassName =
      "inline-flex items-center justify-center gap-2 rounded-control border border-subtle px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base font-bold transition-all hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-page motion-reduce:transition-none motion-reduce:transform-none";
   const socialClassName =
      "inline-flex items-center gap-2 py-1 text-sm text-secondary hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

   return (
      <SectionContainer
         className="bg-surface z-10"
         innerClassName="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16"
      >
         <div className="flex flex-col gap-8 md:gap-12 w-full max-w-190 order-2 lg:order-1">
            <div className="flex flex-col gap-6 md:gap-8 text-left">
               {/* Title & role — appear first */}
               <div className="flex flex-col gap-2 md:gap-4">
                  <Typography
                     variant="hero"
                     className="hero-shimmer animate-shimmer motion-reduce:bg-none motion-reduce:text-body"
                  >
                     Christian Serrano
                  </Typography>
                  <p className="text-lg md:text-4xl lg:text-5xl leading-tight font-bold text-primary">
                     {dict.hero.headline}
                  </p>
                  <Typography variant="body" className="max-w-xl text-pretty">
                     {dict.hero.intro}
                  </Typography>
               </div>

               {/* Stats badges — 3 rows scroll en mobile, wrap en desktop */}
               <style>{`
                   @media (max-width: 1023px) {
                      .hero-stats-scroll {
                         -webkit-mask-image: linear-gradient(to right, black 88%, transparent 100%);
                         mask-image: linear-gradient(to right, black 88%, transparent 100%);
                      }
                   }
                `}</style>
               <div className="w-full min-w-0">
                  <div className="hero-stats-scroll w-full overflow-x-auto scrollbar-hide lg:overflow-visible">
                     <div className="group grid grid-rows-3 grid-flow-col gap-2 w-max lg:w-auto lg:grid-rows-none lg:flex lg:flex-wrap lg:gap-3">
                        {dict.hero.stats.map((stat) => (
                           <Tooltip
                              key={stat.label}
                              content={stat.tooltip}
                              align="right"
                              direction="center"
                              closeAriaLabel={dict.ui.closeTooltip}
                           >
                              <div className="cursor-default transition-opacity duration-200 group-hover:opacity-40 hover:!opacity-100">
                                 <span className="inline-flex items-baseline gap-1.5 px-4 py-2 rounded-full bg-surface border border-subtle text-sm leading-snug transition-all duration-200 ease-out hover:-translate-y-1 whitespace-nowrap">
                                    <Typography
                                       variant="small"
                                       as="span"
                                       weight="bold"
                                       className="text-primary"
                                    >
                                       {stat.value}
                                    </Typography>
                                    <Typography
                                       variant="small"
                                       as="span"
                                       className="text-secondary"
                                    >
                                       {stat.label}
                                    </Typography>
                                 </span>
                              </div>
                           </Tooltip>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            <div className="flex flex-col gap-3 md:gap-4">
               <div className="flex flex-wrap items-start gap-3 md:gap-4">
                  <a
                     href={dict.hero.actions.cvLink}
                     download
                     target="_blank"
                     rel="noopener noreferrer"
                     className={`${actionClassName} bg-primary text-primary-contrast hover:bg-primary/90`}
                  >
                     <MdDescription
                        aria-hidden="true"
                        className="size-4 sm:size-5 shrink-0"
                     />
                     {dict.hero.actions.cv}
                  </a>
                  <a
                     href="#contact"
                     className={`${actionClassName} bg-page/50 text-primary hover:bg-page/80`}
                  >
                     {dict.hero.actions.contact}
                  </a>
               </div>
               <div className="flex flex-wrap gap-x-5 gap-y-1">
                  <a
                     href={PROFESSIONAL_LINKS.github}
                     target="_blank"
                     rel="noopener noreferrer"
                     className={socialClassName}
                  >
                     <FaGithub aria-hidden="true" />
                     {dict.hero.actions.github}
                  </a>
                  <a
                     href={PROFESSIONAL_LINKS.linkedin}
                     target="_blank"
                     rel="noopener noreferrer"
                     className={socialClassName}
                  >
                     <FaLinkedin aria-hidden="true" />
                     {dict.hero.actions.linkedin}
                  </a>
               </div>
            </div>
         </div>

         <div className="animate-fade-up-once order-1 lg:order-2 shrink-0">
            <div className="relative size-70 sm:size-80 lg:size-90 rounded-full border-3 border-subtle overflow-hidden bg-page shadow-xl hover:scale-[1.02] transition-all duration-500 animate-float motion-reduce:animate-none">
               <Image
                  src={profileImg}
                  alt="Christian Serrano"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 360px"
               />
            </div>
         </div>
      </SectionContainer>
   );
};
