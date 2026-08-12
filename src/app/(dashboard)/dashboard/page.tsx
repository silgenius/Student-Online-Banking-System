import BalanceCard from "@/components/dashboard/balance-card";
import QuickActions from "@/components/dashboard/quick-actions";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import StatCard from "@/components/dashboard/stat-card";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: account } = await supabase
    .from("accounts")
    .select("id, account_number, balance")
    .eq("profile_id", user!.id)
    .single();

  const { data: transactions } = await supabase
    .from("transactions")
    .select(
      "id, reference, type, amount, description, created_at, sender_account_id, recipient_account_id",
    )
    .or(
      `sender_account_id.eq.${account?.id},recipient_account_id.eq.${account?.id}`,
    )
    .order("created_at", { ascending: false });

  const { data: allBills } = await supabase
    .from("bills")
    .select("id")
    .eq("is_active", true);
  const { data: paidBills } = await supabase
    .from("bill_payments")
    .select("bill_id")
    .eq("profile_id", user!.id);

  const paidBillIds = new Set((paidBills ?? []).map((p) => p.bill_id));
  const outstandingCount = (allBills ?? []).filter(
    (b) => !paidBillIds.has(b.id),
  ).length;

  const withDirection = (transactions ?? []).map((tx) => ({
    ...tx,
    direction: (tx.recipient_account_id === account?.id ? "in" : "out") as
      | "in"
      | "out",
  }));

  const totalReceived = withDirection
    .filter((tx) => tx.direction === "in")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const totalTransferred = withDirection
    .filter((tx) => tx.direction === "out" && tx.type !== "initial_deposit")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <BalanceCard
            accountNumber={account?.account_number ?? ""}
            balance={Number(account?.balance ?? 0)}
          />
        </div>
        <StatCard label="Total Received" value={totalReceived} tone="accent" />
        <StatCard
          label="Total Transferred"
          value={totalTransferred}
          tone="danger"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Outstanding Bills"
          value={outstandingCount}
          tone="gold"
          format="count"
        />
      </div>

      <div>
        <h2 className="font-display text-lg font-semibold text-ink mb-3">
          Quick Actions
        </h2>
        <QuickActions />
      </div>

      <div>
        <h2 className="font-display text-lg font-semibold text-ink mb-3">
          Recent Transactions
        </h2>
        <RecentTransactions transactions={withDirection.slice(0, 5)} />
      </div>
    </div>
  );
}
