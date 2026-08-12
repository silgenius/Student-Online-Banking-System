import Link from "next/link";
import { formatCurrency, formatDateTime } from "@/lib/formatters";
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

export default function TransactionTable({ transactions }: { transactions: Tx[] }) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
        <p className="font-body text-sm text-slate">No transactions found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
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
                  <Link href={`/transactions/${tx.id}`} className="font-mono text-xs text-ink hover:text-accent">
                    {tx.reference}
                  </Link>
                </td>
                <td className="px-5 py-3 font-body text-ink capitalize">{tx.type.replace("_", " ")}</td>
                <td className="px-5 py-3 font-body text-slate">{date}</td>
                <td className="px-5 py-3"><StatusBadge status={tx.status} /></td>
                <td className={`px-5 py-3 text-right font-mono font-semibold ${tx.direction === "in" ? "text-accent" : "text-danger"}`}>
                  {tx.direction === "in" ? "+" : "-"}{formatCurrency(tx.amount)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}