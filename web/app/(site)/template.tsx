import { ViewTransition } from "react";

/**
 * Page transitions. A template remounts on every navigation (unlike the layout), so this ViewTransition sees
 * the old page exit and the new one enter. Next.js runs navigations as React transitions, which is what
 * triggers the animation. The `page` class is styled in globals.css (fade + small rise; none with reduced motion).
 * The header and footer have their own view-transition names, so they stay still.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
