type Status =
  | "Active"
  | "Confirmed"
  | "Pending"
  | "Completed"
  | "Cancelled"
  | "Available"
  | "Rented"
  | "Maintenance"
  | "Paid";

const styles: Record<Status, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Confirmed: "bg-blue-50 text-blue-700",
  Pending: "bg-amber-50 text-amber-700",
  Completed: "bg-teal-50 text-teal-700",
  Cancelled: "bg-rose-50 text-rose-700",
  Available: "bg-emerald-50 text-emerald-700",
  Rented: "bg-blue-50 text-blue-700",
  Maintenance: "bg-orange-50 text-orange-700",
  Paid: "bg-emerald-50 text-emerald-700",
};

const VendorStatusBadge = ({ status }: { status: Status }) => {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[9px] font-bold sm:px-3 sm:text-[10px] ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default VendorStatusBadge;
