"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import ReceiptPDF from "./receipt-pdf";

type Props = React.ComponentProps<typeof ReceiptPDF>;

export default function DownloadPdfButton(props: Props) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    const { pdf } = await import("@react-pdf/renderer");
    const blob = await pdf(<ReceiptPDF {...props} />).toBlob();

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${props.reference}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
    setLoading(false);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="flex items-center gap-2 bg-ink text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-ink/90 transition mx-auto disabled:opacity-50"
    >
      <Download size={16} />
      {loading ? "Generating..." : "Download Receipt (PDF)"}
    </button>
  );
}
