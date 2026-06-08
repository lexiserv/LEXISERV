"use client";

import React, { useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

export default function GoogleAnalyticsLoader() {
  const [gaId] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      // 1. Check if the founder set a custom ID in the Admin Panel (saved in localStorage)
      const storedId = localStorage.getItem("NEXT_PUBLIC_GA_ID");
      if (storedId && storedId.trim().startsWith("G-")) {
        return storedId.trim();
      }

      // 2. Fallback to the build-time environment variable
      const envId = process.env.NEXT_PUBLIC_GA_ID;
      if (envId && envId.trim().startsWith("G-")) {
        return envId.trim();
      }
    }
    return null;
  });

  if (!gaId) {
    return null;
  }

  return <GoogleAnalytics gaId={gaId} />;
}
