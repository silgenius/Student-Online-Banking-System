"use client";

import { createClient } from "@/lib/supabase/client";
import { profileSchema, type ProfileInput } from "@/lib/validations/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

type Profile = {
  full_name: string;
  matric_number: string;
  email: string;
  department: string | null;
  created_at: string;
};

export default function ProfileInfo({
  profile,
  accountNumber,
}: {
  profile: Profile;
  accountNumber: string;
}) {
  const supabase = createClient();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: profile.full_name,
      department: profile.department ?? "",
    },
  });

  const onSubmit = async (values: ProfileInput) => {
    setError(null);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: values.fullName,
        department: values.department || null,
      })
      .eq("id", user!.id);

    if (error) {
      setError("Could not update profile. Please try again.");
      return;
    }

    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-semibold text-ink">Profile</h2>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="text-accent text-sm font-medium"
          >
            Edit
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Full name
            </label>
            <input
              {...register("fullName")}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.fullName && (
              <p className="text-danger text-xs mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Department
            </label>
            <input
              {...register("department")}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {error && (
            <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="flex-1 rounded-lg py-2.5 text-sm font-medium border border-gray-200 text-slate hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-ink text-white rounded-lg py-2.5 text-sm font-medium hover:bg-ink/90 transition disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3 text-sm">
          {saved && (
            <p className="text-accent bg-accent/10 rounded-lg px-3 py-2">
              Profile updated.
            </p>
          )}
          <Row label="Full Name" value={profile.full_name} />
          <Row label="Matric Number" value={profile.matric_number} mono />
          <Row label="Email" value={profile.email} />
          <Row label="Department" value={profile.department ?? "—"} />
          <Row label="Account Number" value={accountNumber} mono />
          <Row
            label="Member Since"
            value={new Date(profile.created_at).toLocaleDateString("en-NG", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          />
        </div>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span className="font-body text-slate">{label}</span>
      <span className={`text-ink font-medium ${mono ? "font-mono" : ""}`}>
        {value}
      </span>
    </div>
  );
}
