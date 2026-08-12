"use client";

import TransactionTable from "@/components/transactions/transaction-table";
import { createClient } from "@/lib/supabase/client";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

const PAGE_SIZE = 15;

export default function TransactionsPage() {
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { data: account } = await supabase
        .from("accounts")
        .select("id")
        .eq("profile_id", user!.id)
        .single();

      if (!account) {
        setLoading(false);
        return;
      }

      let query = supabase
        .from("transactions")
        .select("*", { count: "exact" })
        .or(
          `sender_account_id.eq.${account.id},recipient_account_id.eq.${account.id}`,
        )
        .order("created_at", { ascending: false })
        .range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);

      if (typeFilter !== "all") query = query.eq("type", typeFilter);
      if (search) query = query.ilike("reference", `%${search}%`);

      const { data, count } = await query;

      setTransactions(
        (data ?? []).map((tx) => ({
          ...tx,
          direction: tx.recipient_account_id === account.id ? "in" : "out",
        })),
      );
      setTotalCount(count ?? 0);
      setLoading(false);
    };

    load();
  }, [search, typeFilter, page]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  return (
    <div className="max-w-4xl space-y-4">
      <h1 className="font-display text-2xl font-semibold text-ink">
        Transaction History
      </h1>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate"
          />
          <input
            value={search}
            onChange={(e) => {
              setPage(0);
              setSearch(e.target.value);
            }}
            placeholder="Search by reference..."
            className="w-full pl-9 rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => {
            setPage(0);
            setTypeFilter(e.target.value);
          }}
          className="w-full sm:w-auto rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="all">All types</option>
          <option value="initial_deposit">Initial Deposit</option>
          <option value="transfer_out">Transfer</option>
          <option value="bill_payment">Bill Payment</option>
        </select>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-8 shadow-sm text-center text-sm text-slate">
          Loading...
        </div>
      ) : (
        <TransactionTable transactions={transactions} />
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 overflow-x-auto py-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-8 h-8 shrink-0 rounded-lg text-sm ${page === i ? "bg-ink text-white" : "text-slate hover:bg-gray-100"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
