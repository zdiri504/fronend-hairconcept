import { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
};

const StatCard = ({ title, value, hint, icon }: StatCardProps) => {
  return (
    <article className="rounded-xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40">
      <div className="mb-4 flex items-center justify-between gap-3 text-muted-foreground">
        <p className="text-sm">{title}</p>
        {icon}
      </div>
      <p className="text-3xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </article>
  );
};

export default StatCard;
