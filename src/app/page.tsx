import {
  ArrowLeftRight,
  ArrowRight,
  GraduationCap,
  LayoutDashboard,
  Lock,
  Receipt,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="font-display text-lg font-semibold text-ink">
            SOBS
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate hover:text-ink px-3 py-2 transition"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium bg-ink text-white px-4 py-2 rounded-lg hover:bg-ink/90 transition"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
        <span className="inline-block bg-accent/10 text-accent text-xs font-medium px-3 py-1 rounded-full mb-6">
          Federal Polytechnic Ilaro
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-ink leading-tight max-w-3xl mx-auto">
          Simulated student banking, built for campus life
        </h1>
        <p className="font-body text-base sm:text-lg text-slate mt-5 max-w-xl mx-auto">
          Manage a digital account, send money to fellow students, and pay
          school-related bills — all in one modern platform, without ever
          leaving your room.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            href="/register"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-ink/90 transition"
          >
            Create your account
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto text-center px-6 py-3 rounded-lg text-sm font-medium border border-gray-200 text-ink hover:bg-white transition"
          >
            I already have an account
          </Link>
        </div>
        <p className="font-body text-xs text-slate mt-4">
          Every new account starts with a simulated ₦100,000 balance — no real
          money involved.
        </p>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-ink rounded-3xl p-8 sm:p-12 text-white grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">
              No more queues at the bank or cyber café
            </h2>
            <p className="font-body text-white/70 text-sm leading-relaxed">
              Students regularly need to move money to classmates, pay
              departmental dues, or settle hostel and exam fees — and end up
              doing it the slow, physical way. SOBS brings that entire workflow
              onto one screen, styled and secured like a real digital banking
              product.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MiniStat icon={<Zap size={18} />} label="Instant transfers" />
            <MiniStat
              icon={<Receipt size={18} />}
              label="One-tap bill payments"
            />
            <MiniStat icon={<ShieldCheck size={18} />} label="PIN-protected" />
            <MiniStat
              icon={<LayoutDashboard size={18} />}
              label="Full transaction history"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink text-center mb-2">
          Everything a student account needs
        </h2>
        <p className="font-body text-sm text-slate text-center mb-10">
          A simulated, closed-loop environment — safe to use, nothing real at
          risk.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <FeatureCard
            icon={<ArrowLeftRight size={20} />}
            title="Send & receive money"
            description="Transfer simulated funds to any registered student instantly using their account number."
          />
          <FeatureCard
            icon={<Receipt size={20} />}
            title="Pay school bills"
            description="Settle hostel, exam, ICT, and departmental fees directly from your account balance."
          />
          <FeatureCard
            icon={<LayoutDashboard size={20} />}
            title="Track every transaction"
            description="Search, filter, and review your full transaction history with detailed receipts."
          />
          <FeatureCard
            icon={<Lock size={20} />}
            title="PIN-protected payments"
            description="Every transfer and bill payment requires your personal 4-digit PIN to confirm."
          />
          <FeatureCard
            icon={<ShieldCheck size={20} />}
            title="Bank-grade data security"
            description="Row-level security and atomic transactions ensure your balance is always accurate."
          />
          <FeatureCard
            icon={<Zap size={20} />}
            title="Instant onboarding"
            description="Sign up with your matric number and get a funded simulated account in seconds."
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink text-center mb-10">
          Get started in three steps
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Step
            number="1"
            title="Create your account"
            description="Sign up with your name, matric number, and email."
          />
          <Step
            number="2"
            title="Get funded instantly"
            description="Receive a simulated ₦100,000 starting balance, credited automatically."
          />
          <Step
            number="3"
            title="Transfer & pay bills"
            description="Send money to classmates or settle school fees, all with PIN confirmation."
          />
        </div>
      </section>

      {/* ACADEMIC ATTRIBUTION */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
          <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={20} />
          </div>
          <p className="font-body text-sm text-slate leading-relaxed">
            This Student Online Banking System (SOBS) was developed by{" "}
            <span className="text-ink font-medium">Asogba Francis Matthew</span>{" "}
            (Matric Number: <span className="font-mono">2460113276</span>) as a
            final year project submitted in partial fulfillment of the
            requirements for the award of National Diploma (ND) in Computer
            Science, Federal Polytechnic Ilaro.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-display text-sm font-semibold text-ink">
            SOBS
          </span>
          <p className="font-body text-xs text-slate text-center">
            A simulated academic banking platform — no real funds or financial
            institutions involved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function MiniStat({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="bg-white/10 rounded-xl p-4 flex flex-col items-start gap-2">
      <span className="text-accent">{icon}</span>
      <span className="font-body text-xs text-white/80">{label}</span>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="w-9 h-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-display text-base font-semibold text-ink mb-1.5">
        {title}
      </h3>
      <p className="font-body text-sm text-slate leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
      <div className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center mx-auto mb-4 font-mono text-sm font-semibold">
        {number}
      </div>
      <h3 className="font-display text-base font-semibold text-ink mb-1.5">
        {title}
      </h3>
      <p className="font-body text-sm text-slate leading-relaxed">
        {description}
      </p>
    </div>
  );
}
