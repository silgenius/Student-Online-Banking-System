import { formatCurrency, formatDateTime } from "@/lib/formatters";

type ReceiptProps = {
  reference: string;
  type: string;
  amount: number;
  status: string;
  created_at: string;
  description: string | null;
  studentName: string;
  accountNumber: string;
  counterpartyLabel: string | null;
  counterpartyValue: string | null;
};

export default function Receipt(props: ReceiptProps) {
  const { date, time } = formatDateTime(props.created_at);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 max-w-md mx-auto print:shadow-none print:rounded-none">
      <div className="text-center border-b border-gray-100 pb-4 mb-4">
        <p className="font-display text-lg font-semibold text-ink">
          Federal Polytechnic Ilaro
        </p>
        <p className="font-body text-xs text-slate">
          Student Online Banking System (SOBS)
        </p>
      </div>

      <p className="text-center font-body text-xs text-slate uppercase tracking-wide mb-1">
        Transaction Receipt
      </p>
      <p
        className={`text-center font-mono text-2xl font-semibold mb-4 ${props.status === "completed" ? "text-accent" : "text-danger"}`}
      >
        {formatCurrency(props.amount)}
      </p>

      <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
        <Row label="Student" value={props.studentName} />
        <Row label="Account Number" value={props.accountNumber} mono />
        <Row label="Reference" value={props.reference} mono />
        <Row label="Type" value={props.type.replace("_", " ")} capitalize />
        {props.counterpartyLabel && props.counterpartyValue && (
          <Row
            label={props.counterpartyLabel}
            value={props.counterpartyValue}
          />
        )}
        {props.description && (
          <Row label="Description" value={props.description} />
        )}
        <Row label="Date" value={date} />
        <Row label="Time" value={time} />
        <Row label="Status" value={props.status} capitalize />
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 text-center">
        <p className="font-body text-[11px] text-slate">
          This is a simulated transaction generated within an academic Final
          Year Project. No real funds were transferred and this receipt has no
          monetary value.
        </p>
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
    <div className="flex justify-between">
      <span className="font-body text-slate">{label}</span>
      <span
        className={`text-ink font-medium ${mono ? "font-mono" : ""} ${capitalize ? "capitalize" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
