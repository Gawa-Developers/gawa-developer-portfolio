"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = pathname === "/contact";

  return (
    <MotionConfig reducedMotion="never">
      {!bare && <Navbar />}
      {children}
      {!bare && <Footer />}
    </MotionConfig>
  );
}
