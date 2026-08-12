export default function StatusBadge({ status }: { status: string }) {
  const styles =
    status === "completed"
      ? "bg-accent/10 text-accent"
      : "bg-danger/10 text-danger";
  return (
    <span
      className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${styles}`}
    >
      {status}
    </span>
  );
}
