"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

export default function ResetPasswordPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });
    if (error) {
      setError("Something went wrong. Please try again.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8">
        <h1 className="font-display text-2xl font-semibold text-ink mb-1">
          Reset password
        </h1>
        <p className="font-body text-sm text-slate mb-6">
          {"We'll email you a link to reset your password."}
        </p>

        {sent ? (
          <p className="text-accent text-sm bg-green-50 rounded-lg px-3 py-2">
            Check your inbox for a reset link.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {error && <p className="text-danger text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-ink text-white rounded-lg py-2.5 text-sm font-medium hover:bg-ink/90 transition"
            >
              Send reset link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
