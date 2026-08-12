"use client";

import { createClient } from "@/lib/supabase/client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Navbar({ fullName }: { fullName: string }) {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      <p className="font-body text-sm text-slate">
        Welcome, <span className="text-ink font-medium">{fullName}</span>
      </p>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-sm text-slate hover:text-danger transition"
      >
        <LogOut size={16} />
        Log out
      </button>
    </header>
  );
}
