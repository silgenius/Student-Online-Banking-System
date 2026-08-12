export default function PinInput({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-1">
        Enter your 4-digit PIN
      </label>
      <input
        type="password"
        inputMode="numeric"
        maxLength={4}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono tracking-[0.5em] text-center focus:outline-none focus:ring-2 focus:ring-accent"
        autoFocus
      />
      {error && <p className="text-danger text-xs mt-1">{error}</p>}
    </div>
  );
}
