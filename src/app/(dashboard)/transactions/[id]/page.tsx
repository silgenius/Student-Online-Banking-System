import StatusBadge from "@/components/transactions/status-badge";
import { formatCurrency, formatDateTime } from "@/lib/formatters";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: account } = await supabase
    .from("accounts")
    .select("id")
    .eq("profile_id", user!.id)
    .single();

  const { data: tx } = await supabase
    .from("transactions")
    .select(
      `
      id, reference, type, amount, description, status, created_at,
      sender_account_id, recipient_account_id,
      sender:accounts!transactions_sender_account_id_fkey(account_number, profiles(full_name)),
      recipient:accounts!transactions_recipient_account_id_fkey(account_number, profiles(full_name))
    `,
    )
    .eq("id", id)
    .single();

  if (!tx) notFound();

  const direction = tx.recipient_account_id === account?.id ? "in" : "out";
  const { date, time } = formatDateTime(tx.created_at);
  const counterparty = direction === "in" ? tx.sender : tx.recipient;

  return (
    <div className="max-w-md">
      <h1 className="font-display text-2xl font-semibold text-ink mb-6">
        Transaction Details
      </h1>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="text-center pb-4 border-b border-gray-100">
          <p
            className={`font-mono text-2xl font-semibold ${direction === "in" ? "text-accent" : "text-danger"}`}
          >
            {direction === "in" ? "+" : "-"}
            {formatCurrency(Number(tx.amount))}
          </p>
          <div className="mt-2">
            <StatusBadge status={tx.status} />
          </div>
        </div>

        <Row label="Reference" value={tx.reference} mono />
        <Row label="Type" value={tx.type.replace("_", " ")} capitalize />
        {counterparty && (
          <Row
            label={direction === "in" ? "From" : "To"}
            value={`${(counterparty as any).profiles?.full_name ?? "N/A"} (${(counterparty as any).account_number})`}
          />
        )}
        {tx.description && <Row label="Description" value={tx.description} />}
        <Row label="Date" value={date} />
        <Row label="Time" value={time} />
        <a
          href={`/transactions/${tx.id}/receipt`}
          className="block text-center mt-4 text-accent text-sm font-medium"
        >
          View / Download Receipt
        </a>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
  capitalize,
}: {
  label: string;
  value: string;
  mono?: boolean;
  capitalize?: boolean;
}) {
  return (
    <div className="flex justify-between text-sm">
      <span className="font-body text-slate">{label}</span>
      <span
        className={`text-ink font-medium ${mono ? "font-mono" : ""} ${capitalize ? "capitalize" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
