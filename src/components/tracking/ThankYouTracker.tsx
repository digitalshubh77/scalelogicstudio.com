"use client";

import { useEffect } from "react";
import { trackBookedVisit } from "@/components/tracking/MetaPixel";

export function ThankYouTracker() {
  useEffect(() => {
    trackBookedVisit();
  }, []);
  return null;
}
