"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";

function AuthBootstrap() {
  const hydrated = useAuthStore((state) => state.hydrated);
  const syncCookie = useAuthStore((state) => state.syncCookie);

  useEffect(() => {
    if (hydrated) {
      syncCookie();
    }
  }, [hydrated, syncCookie]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AuthBootstrap />
      {children}
    </QueryClientProvider>
  );
}
