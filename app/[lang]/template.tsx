import type { ReactNode } from "react";
import { ViewTransition } from "react";

// React 19.3 ViewTransition: `enter`/`exit` accept either a class name or a
// transition-type → class object (unmatched types fall back to `default`).
// Types are added by lib/view-transition.ts before each client navigation.
export default function Template({ children }: { children: ReactNode }) {
   return (
      <ViewTransition
         enter={{
            "nav-back": "slide-from-left",
            "to-detail": "fade-in-soft",
            "lang-switch": "fade-in-soft",
            default: "page-in",
         }}
         exit={{
            "nav-back": "slide-to-right",
            "to-detail": "fade-out-soft",
            "lang-switch": "fade-out-soft",
            default: "page-out",
         }}
         default="none"
      >
         <div className="animate-page-enter motion-reduce:animate-none">
            {children}
         </div>
      </ViewTransition>
   );
}
