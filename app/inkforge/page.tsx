"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import InkForge from "@/components/InkForge";

export default function InkForgePage() {
  const router = useRouter();
  const { token, hydrated } = useAuthStore();

  useEffect(() => {
    if (hydrated && !token) {
      router.replace("/auth/login?from=/inkforge");
    }
  }, [hydrated, router, token]);

  if (!hydrated || !token) {
    return <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="font-mono text-xs text-purple-500 animate-pulse">INITIATING_SESSION...</div>
    </div>;
  }

  return <InkForge />;
}
