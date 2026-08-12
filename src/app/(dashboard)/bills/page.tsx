"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import BillCard from "@/components/bills/bill-card";
import PinInput from "@/components/shared/pin-input";
import { formatCurrency } from "@/lib/formatters";

export default function BillsPage() {
  const supabase = createClient();
  const [bills, setBills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBill, setSelectedBill] = useState<any | null>(null);
  const [pin, setPin] = useState("");
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();

    const { data: allBills } = await supabase.from("bills").select("*").eq("is_active", true);
    const { data: payments } = await supabase.from("bill_payments").select("bill_id").eq("profile_id", user!.id);

    const paidIds = new Set((payments ?? []).map((p) => p.bill_id));
    setBills((allBills ?? []).map((b) => ({ ...b, paid: paidIds.has(b.id) })));
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleConfirmPay = async () => {
    if (!selectedBill) return;

    if (pin.length !== 4) {
      setError("Enter your 4-digit PIN.");
      return;
    }

    setError(null);
    setPaying(true);

    const { error } = await supabase.rpc("pay_bill", { p_bill_id: selectedBill.id, p_pin: pin });

    setPaying(false);

    if (error) {
      setError(error.message.replace(/^.*?:\s*/, "") || "Payment failed. Please try again.");
      setPin("");
      return;
    }

    setSelectedBill(null);
    setPin("");
    load();
  };

  if (loading) {
    return <div className="text-sm text-slate">Loading bills...</div>;
  }

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="font-display text-2xl font-semibold text-ink">Pay Bills</h1>

      {bills.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 shadow-sm text-center text-sm text-slate">No bills available.</div>
      ) : (
        <div className="space-y-3">
          {bills.map((bill) => (
            <BillCard key={bill.id} bill={bill} onPay={() => setSelectedBill(bill)} />
          ))}
        </div>
      )}

      {selectedBill && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-4">
            <p className="font-body text-sm text-slate">Confirm payment for</p>
            <p className="font-display text-lg font-semibold text-ink">{selectedBill.name}</p>
            <p className="font-mono text-2xl font-semibold text-ink">{formatCurrency(selectedBill.amount)}</p>

            <PinInput value={pin} onChange={setPin} />

            {error && <p className="text-danger text-sm bg-red-50 rounded-lg px-3 py-2">{error}</p>}

            <div className="flex gap-3">
              <button
                onClick={() => { setSelectedBill(null); setError(null); setPin(""); }}
                className="flex-1 rounded-lg py-2.5 text-sm font-medium border border-gray-200 text-slate hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPay}
                disabled={paying}
                className="flex-1 bg-accent text-white rounded-lg py-2.5 text-sm font-medium hover:bg-accent/90 transition disabled:opacity-50"
              >
                {paying ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}