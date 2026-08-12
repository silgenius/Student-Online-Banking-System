type Tx = {
  id: string;
  reference: string;
  type: string;
  amount: number;
  description: string | null;
  created_at: string;
  direction: "in" | "out";
};

export default function RecentTransactions({
  transactions,
}: {
  transactions: Tx[];
}) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
        <p className="font-body text-sm text-slate">No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
      {transactions.map((tx) => (
        <div
          key={tx.id}
          className="flex items-center justify-between px-5 py-4"
        >
          <div>
            <p className="font-body text-sm font-medium text-ink capitalize">
              {tx.type.replace("_", " ")}
            </p>
            <p className="font-mono text-xs text-slate">{tx.reference}</p>
          </div>
          <p
            className={`font-mono text-sm font-semibold ${tx.direction === "in" ? "text-accent" : "text-danger"}`}
          >
            {tx.direction === "in" ? "+" : "-"}₦
            {tx.amount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
          </p>
        </div>
      ))}
    </div>
  );
}
