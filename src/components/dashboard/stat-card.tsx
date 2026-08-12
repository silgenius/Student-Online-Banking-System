export default function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "accent" | "danger";
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <p className="font-body text-sm text-slate mb-1">{label}</p>
      <p
        className={`font-mono text-xl font-semibold ${tone === "accent" ? "text-accent" : "text-danger"}`}
      >
        ₦{value.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
      </p>
    </div>
  );
}
