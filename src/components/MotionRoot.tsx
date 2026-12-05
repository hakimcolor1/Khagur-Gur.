"use client";

import { MotionConfig } from "framer-motion";

// If the visitor has turned on "reduce motion" in their phone or computer settings,
// framer-motion skips all the fade/slide animations on the site.
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
