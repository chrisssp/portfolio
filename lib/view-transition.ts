"use client";

import { addTransitionType, type MouseEvent, startTransition } from "react";

/**
 * Runs a client navigation as a React view transition of the given type.
 * Default clicks (external target, modifier keys, other buttons) are left to
 * the anchor/Next Link.
 */
export function navigateWithTransition(
   event: MouseEvent<HTMLAnchorElement>,
   navigate: () => void,
   type?: string,
) {
   if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
   )
      return;
   event.preventDefault();
   startTransition(() => {
      if (type) addTransitionType(type);
      navigate();
   });
}
