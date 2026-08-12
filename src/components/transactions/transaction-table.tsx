import { formatCurrency, formatDateTime } from "@/lib/formatters";
import Link from "next/link";
import StatusBadge from "./status-badge";

type Tx = {
  id: string;
  reference: string;
  type: string;
  amount: number;
  status: string;
  created_at: string;
  direction: "in" | "out";
};

export default function TransactionTable({
  transactions,
}: {
  transactions: Tx[];
}) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
        <p className="font-body text-sm text-slate">No transactions found.</p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile: stacked cards */}
      <div className="md:hidden space-y-3">
        {transactions.map((tx) => {
          const { date } = formatDateTime(tx.created_at);
          return (
            <Link
              key={tx.id}
              href={`/transactions/${tx.id}`}
              className="block bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="min-w-0">
                  <p className="font-body text-sm font-medium text-ink capitalize truncate">
                    {tx.type.replace("_", " ")}
                  </p>
                  <p className="font-mono text-xs text-slate mt-0.5">
                    {tx.reference}
                  </p>
                </div>
                <p
                  className={`font-mono text-sm font-semibold shrink-0 ml-3 ${tx.direction === "in" ? "text-accent" : "text-danger"}`}
                >
                  {tx.direction === "in" ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="font-body text-xs text-slate">{date}</p>
                <StatusBadge status={tx.status} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-slate font-body text-xs">
              <th className="px-5 py-3 font-medium">Reference</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((tx) => {
              const { date } = formatDateTime(tx.created_at);
              return (
                <tr key={tx.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <Link
                      href={`/transactions/${tx.id}`}
                      className="font-mono text-xs text-ink hover:text-accent"
                    >
                      {tx.reference}
                    </Link>
                  </td>
                  <td className="px-5 py-3 font-body text-ink capitalize">
                    {tx.type.replace("_", " ")}
                  </td>
                  <td className="px-5 py-3 font-body text-slate">{date}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td
                    className={`px-5 py-3 text-right font-mono font-semibold ${tx.direction === "in" ? "text-accent" : "text-danger"}`}
                  >
                    {tx.direction === "in" ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
