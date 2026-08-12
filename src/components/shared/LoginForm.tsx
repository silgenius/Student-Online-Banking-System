"use client";

import { createClient } from "@/lib/supabase/client";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const verified = searchParams.get("verified");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginInput) => {
    setServerError(null);
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword(values);

    setLoading(false);

    if (error) {
      setServerError("Invalid email or password.");
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8">
        <h1 className="font-display text-2xl font-semibold text-ink mb-1">
          Welcome back
        </h1>

        <p className="font-body text-sm text-slate mb-6">
          Log in to your SOBS account
        </p>

        {verified === "true" && (
          <p className="text-accent text-sm bg-accent/10 rounded-lg px-3 py-2 mb-4">
            Email verified. Please log in.
          </p>
        )}

        {verified === "false" && (
          <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2 mb-4">
            That verification link is invalid or expired. Please try signing up
            again or request a new link.
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Email
            </label>

            <input
              {...register("email")}
              type="email"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />

            {errors.email && (
              <p className="text-danger text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Password
            </label>

            <input
              {...register("password")}
              type="password"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />

            {errors.password && (
              <p className="text-danger text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {serverError && (
            <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2">
              {serverError}
            </p>
          )}

          <div className="text-right">
            <a href="/reset-password" className="text-sm text-accent">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-white rounded-lg py-2.5 text-sm font-medium hover:bg-ink/90 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="text-sm text-slate text-center mt-6">
          {"Don't have an account? "}
          <a href="/register" className="text-accent font-medium">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
