import PinSection from "@/components/profile/pin-section";
import ProfileInfo from "@/components/profile/profile-info";
import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "full_name, matric_number, email, department, created_at, pin_set_at",
    )
    .eq("id", user!.id)
    .single();

  const { data: account } = await supabase
    .from("accounts")
    .select("account_number")
    .eq("profile_id", user!.id)
    .single();

  return (
    <div className="max-w-md space-y-6">
      <h1 className="font-display text-2xl font-semibold text-ink">Profile</h1>
      <ProfileInfo
        profile={profile!}
        accountNumber={account?.account_number ?? ""}
      />
      <PinSection pinAlreadySet={!!profile?.pin_set_at} />
    </div>
  );
}
