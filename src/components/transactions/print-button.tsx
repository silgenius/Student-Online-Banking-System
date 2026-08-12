"use client";

import { Download } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="print:hidden flex items-center gap-2 bg-ink text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-ink/90 transition mx-auto"
    >
      <Download size={16} />
      Download Receipt
    </button>
  );
}
