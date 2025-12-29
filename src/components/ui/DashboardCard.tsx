interface IDashboardCardProps {
  title: string;
  count?: string;
}

export default function DashboardCard({ title, count }: IDashboardCardProps) {
  return (
    <div
      className="
        w-full h-40 rounded-xl bg-white
        border border-slate-200
        shadow-sm hover:shadow-md
        transition-all duration-300
        p-5 flex flex-col
      "
    >
      {/* Title */}
      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center">
        <span className="text-4xl font-bold text-slate-800">
          {count ?? "—"}
        </span>
      </div>
    </div>
  );
}
