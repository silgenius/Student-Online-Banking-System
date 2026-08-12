import BackButton from "@/components/shared/back-button";
import DownloadPdfButton from "@/components/transactions/download-pdf-button";
import Receipt from "@/components/transactions/receipt";
import { formatDateTime } from "@/lib/formatters";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user!.id)
    .single();

  const { data: account } = await supabase
    .from("accounts")
    .select("id, account_number")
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

  if (!tx || !account) notFound();

  const direction = tx.recipient_account_id === account.id ? "in" : "out";
  const counterparty = direction === "in" ? tx.sender : tx.recipient;
  const { date, time } = formatDateTime(tx.created_at);

  let counterpartyLabel: string | null = null;
  let counterpartyValue: string | null = null;

  if (tx.type === "bill_payment") {
    counterpartyLabel = "Paid To";
    counterpartyValue = "Federal Polytechnic Ilaro";
  } else if (counterparty) {
    counterpartyLabel = direction === "in" ? "From" : "To";
    counterpartyValue = `${(counterparty as any).profiles?.full_name ?? "N/A"} (${(counterparty as any).account_number})`;
  }

  const receiptData = {
    reference: tx.reference,
    type: tx.type,
    amount: Number(tx.amount),
    status: tx.status,
    date,
    time,
    description: tx.description,
    studentName: profile?.full_name ?? "",
    accountNumber: account.account_number,
    counterpartyLabel,
    counterpartyValue,
  };

  return (
    <div className="space-y-6">
      <BackButton />
      <Receipt {...receiptData} created_at={tx.created_at} />
      <DownloadPdfButton {...receiptData} />
    </div>
  );
}
