"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UserPlus } from "lucide-react";
import { apiSignup } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/Toast";

const signupSchema = z
  .object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { showToast, ToastElement } = useToast();

  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const signupMutation = useMutation({
    mutationFn: (values: SignupValues) => apiSignup(values.email, values.password),
    onSuccess: (data, variables) => {
      setAuth({ email: variables.email }, data.token);
      showToast("Account created. Routing to InkForge.", "success");
      router.push("/inkforge");
      router.refresh();
    },
    onError: (error) => {
      showToast(error.message || "Signup failed", "error");
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(167,139,250,0.2),transparent_26%),linear-gradient(180deg,rgba(3,3,3,0.96),rgba(9,9,11,1))]" />

      <Card className="w-full max-w-md border-purple-500/20 bg-zinc-950/85 shadow-[0_0_70px_rgba(124,58,237,0.12)]">
        <CardHeader className="space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
            <UserPlus className="h-5 w-5 text-purple-300" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
              New Operator
            </p>
            <CardTitle className="mt-2 text-3xl text-white">Sign Up</CardTitle>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Create a JWT-backed account, then jump directly into the protected
              InkForge builder.
            </p>
          </div>
        </CardHeader>

        <CardContent>
          <form
            className="space-y-5"
            onSubmit={form.handleSubmit((values) => signupMutation.mutate(values))}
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

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                className="border-white/10 bg-black/40 text-white"
                {...form.register("confirmPassword")}
              />
              {form.formState.errors.confirmPassword ? (
                <p className="text-xs text-red-400">
                  {form.formState.errors.confirmPassword.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="purple"
              className="h-11 w-full"
              disabled={signupMutation.isPending}
            >
              <UserPlus className="h-4 w-4" />
              {signupMutation.isPending ? "Creating..." : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-sm text-zinc-500">
            Already registered?{" "}
            <Link
              href="/auth/login"
              className="text-purple-300 transition hover:text-purple-200"
            >
              Login instead
            </Link>
          </p>
        </CardContent>
      </Card>

      {ToastElement}
    </main>
  );
}
