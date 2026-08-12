export default function BalanceCard({
  accountNumber,
  balance,
}: {
  accountNumber: string;
  balance: number;
}) {
  return (
    <div className="bg-ink text-white rounded-2xl p-6 shadow-sm">
      <p className="font-body text-sm text-white/60 mb-1">Available Balance</p>
      <p className="font-mono text-3xl font-semibold mb-4">
        ₦{balance.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
      </p>
      <div className="flex items-center justify-between">
        <p className="font-body text-xs text-white/50">Account Number</p>
        <p className="font-mono text-sm tracking-wide">{accountNumber}</p>
      </div>
    </div>
  );
}
