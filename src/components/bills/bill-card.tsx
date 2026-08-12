import { formatCurrency } from "@/lib/formatters";

type Bill = {
  id: string;
  name: string;
  description: string | null;
  amount: number;
  due_date: string | null;
  paid: boolean;
};

export default function BillCard({
  bill,
  onPay,
}: {
  bill: Bill;
  onPay: (id: string) => void;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-between">
      <div>
        <p className="font-body text-sm font-medium text-ink">{bill.name}</p>
        {bill.description && (
          <p className="font-body text-xs text-slate mt-0.5">
            {bill.description}
          </p>
        )}
        {bill.due_date && (
          <p className="font-body text-xs text-slate mt-1">
            Due{" "}
            {new Date(bill.due_date).toLocaleDateString("en-NG", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        )}
      </div>
      <div className="text-right">
        <p className="font-mono text-sm font-semibold text-ink mb-2">
          {formatCurrency(bill.amount)}
        </p>
        {bill.paid ? (
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-accent/10 text-accent">
            Paid
          </span>
        ) : (
          <button
            onClick={() => onPay(bill.id)}
            className="text-xs font-medium bg-ink text-white px-3 py-1.5 rounded-lg hover:bg-ink/90 transition"
          >
            Pay Now
          </button>
        )}
      </div>
    </div>
  );
}
