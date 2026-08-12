"use client";

import PinInput from "@/components/shared/pin-input";
import { createClient } from "@/lib/supabase/client";
import { transferSchema, type TransferInput } from "@/lib/validations/transfer";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

type Step = "form" | "confirm" | "success";

export default function TransferPage() {
  const supabase = createClient();
  const [step, setStep] = useState<Step>("form");
  const [recipientName, setRecipientName] = useState<string | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    reference: string;
    amount: number;
  } | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<TransferInput>({ resolver: zodResolver(transferSchema) });

  const handleLookup = async (values: TransferInput) => {
    setLookupError(null);
    setServerError(null);
    setLoading(true);

    const { data, error } = await supabase.rpc("lookup_account", {
      p_account_number: values.accountNumber,
    });

    setLoading(false);

    if (error || !data?.found) {
      setLookupError(
        "Account not found. Check the account number and try again.",
      );
      return;
    }

    setRecipientName(data.full_name);
    setStep("confirm");
  };

  const handleConfirm = async () => {
    setServerError(null);

    if (pin.length !== 4) {
      setServerError("Enter your 4-digit PIN.");
      return;
    }

    setLoading(true);
    const values = getValues();

    const { data, error } = await supabase.rpc("transfer_funds", {
      p_recipient_account_number: values.accountNumber,
      p_amount: values.amount,
      p_description: values.description || null,
      p_pin: pin,
    });

    setLoading(false);

    if (error) {
      const message =
        error.message.replace(/^.*?:\s*/, "") ||
        "Transfer failed. Please try again.";
      setServerError(message);
      setPin("");
      return;
    }

    setResult({ reference: data.reference, amount: data.amount });
    setStep("success");
  };

  return (
    <div className="max-w-md">
      <h1 className="font-display text-2xl font-semibold text-ink mb-6">
        Transfer Money
      </h1>

      {step === "form" && (
        <form
          onSubmit={handleSubmit(handleLookup)}
          className="bg-white rounded-2xl p-6 shadow-sm space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Recipient account number
            </label>
            <input
              {...register("accountNumber")}
              placeholder="SOBS-CS20211234"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.accountNumber && (
              <p className="text-danger text-xs mt-1">
                {errors.accountNumber.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Amount (₦)
            </label>
            <input
              {...register("amount")}
              type="number"
              step="0.01"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.amount && (
              <p className="text-danger text-xs mt-1">
                {errors.amount.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Description (optional)
            </label>
            <input
              {...register("description")}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {lookupError && (
            <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2">
              {lookupError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-white rounded-lg py-2.5 text-sm font-medium hover:bg-ink/90 transition disabled:opacity-50"
          >
            {loading ? "Checking..." : "Continue"}
          </button>
        </form>
      )}

      {step === "confirm" && (
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <p className="font-body text-sm text-slate">
            You're about to transfer
          </p>
          <p className="font-mono text-2xl font-semibold text-ink">
            ₦
            {Number(getValues("amount")).toLocaleString("en-NG", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="font-body text-sm text-slate">
            to <span className="text-ink font-medium">{recipientName}</span> (
            {getValues("accountNumber")})
          </p>

          <PinInput value={pin} onChange={setPin} />

          {serverError && (
            <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2">
              {serverError}
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => {
                setStep("form");
                setPin("");
                setServerError(null);
              }}
              className="flex-1 rounded-lg py-2.5 text-sm font-medium border border-gray-200 text-slate hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              onClick={handleConfirm}
              disabled={loading}
              className="flex-1 bg-accent text-white rounded-lg py-2.5 text-sm font-medium hover:bg-accent/90 transition disabled:opacity-50"
            >
              {loading ? "Processing..." : "Confirm Transfer"}
            </button>
          </div>
        </div>
      )}

      {step === "success" && result && (
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center space-y-2">
          <p className="text-accent font-display text-lg font-semibold">
            Transfer completed successfully
          </p>
          <p className="font-mono text-sm text-slate">
            ₦
            {result.amount.toLocaleString("en-NG", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="font-mono text-xs text-slate">{result.reference}</p>
          <a
            href="/dashboard"
            className="inline-block mt-4 text-accent text-sm font-medium"
          >
            Back to Dashboard
          </a>
        </div>
      )}
    </div>
  );
}
