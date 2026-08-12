import { ArrowLeftRight, FileText, Receipt } from "lucide-react";
import Link from "next/link";

const actions = [
  { href: "/transfer", label: "Transfer Money", icon: ArrowLeftRight },
  { href: "/bills", label: "Pay Bills", icon: Receipt },
  { href: "/transactions", label: "View Transactions", icon: FileText },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-3 hover:shadow-md transition"
        >
          <div className="bg-accent/10 text-accent rounded-full p-2">
            <Icon size={18} />
          </div>
          <span className="font-body text-sm font-medium text-ink">
            {label}
          </span>
        </Link>
      ))}
    </div>
  );
}
