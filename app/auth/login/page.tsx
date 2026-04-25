"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { LockKeyhole, LogIn } from "lucide-react";
import { apiLogin } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/Toast";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { showToast, ToastElement } = useToast();

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const from = searchParams.get("from") || "/inkforge";

  const loginMutation = useMutation({
    mutationFn: (values: LoginValues) => apiLogin(values.email, values.password),
    onSuccess: (data, variables) => {
      setAuth({ email: variables.email }, data.token);
      showToast("Access granted. Routing to InkForge.", "success");
      router.push(from);
      router.refresh();
    },
    onError: (error) => {
      showToast(error.message || "Login failed", "error");
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_30%),linear-gradient(180deg,rgba(3,3,3,0.96),rgba(9,9,11,1))]" />

      <Card className="w-full max-w-md border-purple-500/20 bg-zinc-950/85 shadow-[0_0_70px_rgba(124,58,237,0.12)]">
        <CardHeader className="space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
            <LockKeyhole className="h-5 w-5 text-purple-300" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              InkForge Access
            </p>
            <CardTitle className="mt-2 text-3xl text-white">Login</CardTitle>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              The backend expects JWT auth. Enter your credentials to unlock the
              protected builder.
            </p>
          </div>
        </CardHeader>

        <CardContent>
          <form
            className="space-y-5"
            onSubmit={form.handleSubmit((values) => loginMutation.mutate(values))}
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="operator@inkforge.dev"
                className="border-white/10 bg-black/40 text-white"
                {...form.register("email")}
              />
              {form.formState.errors.email ? (
                <p className="text-xs text-red-400">
                  {form.formState.errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="border-white/10 bg-black/40 text-white"
                {...form.register("password")}
              />
              {form.formState.errors.password ? (
                <p className="text-xs text-red-400">
                  {form.formState.errors.password.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="purple"
              className="h-11 w-full"
              disabled={loginMutation.isPending}
            >
              <LogIn className="h-4 w-4" />
              {loginMutation.isPending ? "Authorizing..." : "Enter InkForge"}
            </Button>
          </form>

          <p className="mt-6 text-sm text-zinc-500">
            Need an account?{" "}
            <Link
              href="/auth/signup"
              className="text-purple-300 transition hover:text-purple-200"
            >
              Create one here
            </Link>
          </p>
        </CardContent>
      </Card>

      {ToastElement}
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="flex min-h-screen items-center justify-center px-6 py-12 bg-zinc-950">
        <div className="animate-pulse text-purple-400 font-mono text-sm uppercase tracking-widest">
          Initializing Access Protocol...
        </div>
      </main>
    }>
      <LoginContent />
    </Suspense>
  );
}
