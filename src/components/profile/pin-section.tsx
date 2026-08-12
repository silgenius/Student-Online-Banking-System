"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pinSchema, type PinInput } from "@/lib/validations/profile";
import { createClient } from "@/lib/supabase/client";

export default function PinSection({ pinAlreadySet }: { pinAlreadySet: boolean }) {
  const supabase = createClient();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PinInput>({ resolver: zodResolver(pinSchema) });

  const onSubmit = async (values: PinInput) => {
    setError(null);
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Step 1: confirm identity by re-verifying the password.
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: user!.email!,
      password: values.password,
    });

    if (authError) {
      setLoading(false);
      setError("Incorrect password.");
      return;
    }

    // Step 2: only now set the PIN, via the RPC (hashed server-side).
    const { error: pinError } = await supabase.rpc("set_transaction_pin", {
      p_new_pin: values.newPin,
    });

    setLoading(false);

    if (pinError) {
      setError(pinError.message.replace(/^.*?:\s*/, "") || "Could not set PIN. Please try again.");
      return;
    }

    setSuccess(true);
    reset();
    setOpen(false);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-ink">Transaction PIN</h2>
          <p className="font-body text-xs text-slate mt-1">
            {pinAlreadySet ? "PIN is set." : "No PIN set yet."}
          </p>
        </div>
        {!open && (
          <button onClick={() => setOpen(true)} className="text-accent text-sm font-medium">
            {pinAlreadySet ? "Change PIN" : "Set PIN"}
          </button>
        )}
      </div>

      {success && (
        <p className="text-accent text-sm bg-accent/10 rounded-lg px-3 py-2 mb-3">PIN updated successfully.</p>
      )}

      {open && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">Current password</label>
            <input
              {...register("password")}
              type="password"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">New 4-digit PIN</label>
            <input
              {...register("newPin")}
              type="password"
              inputMode="numeric"
              maxLength={4}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.newPin && <p className="text-danger text-xs mt-1">{errors.newPin.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">Confirm PIN</label>
            <input
              {...register("confirmPin")}
              type="password"
              inputMode="numeric"
              maxLength={4}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.confirmPin && <p className="text-danger text-xs mt-1">{errors.confirmPin.message}</p>}
          </div>

          {error && <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2">{error}</p>}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => { setOpen(false); setError(null); reset(); }}
              className="flex-1 rounded-lg py-2.5 text-sm font-medium border border-gray-200 text-slate hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-ink text-white rounded-lg py-2.5 text-sm font-medium hover:bg-ink/90 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save PIN"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}