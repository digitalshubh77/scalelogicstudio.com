"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function FAQPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/contact#faq");
  }, [router]);

  return null;
}
