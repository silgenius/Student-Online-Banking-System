import LoginForm from "@/components/shared/LoginForm";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-surface px-4">
          <div className="text-sm text-slate">Loading login...</div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
