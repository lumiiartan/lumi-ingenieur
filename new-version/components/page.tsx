import { ViewTransition, type ReactNode } from "react";

/** Wraps each page so client navigations rise in softly (View Transitions; ignored where unsupported). */
export function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div className="page">{children}</div>
    </ViewTransition>
  );
}
