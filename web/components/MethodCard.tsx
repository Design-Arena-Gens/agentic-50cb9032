import type { FC, ReactNode } from "react";

interface MethodCardProps {
  title: string;
  badge: string;
  color: "teal" | "ink" | "amber" | "sand";
  children: ReactNode;
}

const colorMap = {
  teal: "bg-teal-50 border-teal-200 shadow-[0_20px_60px_-30px_rgba(34,115,102,0.5)]",
  ink: "bg-ink-50 border-ink-200 shadow-[0_20px_60px_-30px_rgba(31,38,179,0.5)]",
  amber:
    "bg-amber-50 border-amber-200 shadow-[0_20px_60px_-30px_rgba(240,135,20,0.45)]",
  sand: "bg-sand-50 border-sand-200 shadow-[0_20px_60px_-30px_rgba(169,121,69,0.45)]",
};

const badgeColor = {
  teal: "bg-teal-500/90 text-white",
  ink: "bg-ink-600/90 text-white",
  amber: "bg-amber-500/90 text-white",
  sand: "bg-sand-500/90 text-white",
};

const MethodCard: FC<MethodCardProps> = ({ title, badge, color, children }) => {
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border p-8 transition-transform duration-500 hover:-translate-y-2 ${colorMap[color]}`}
    >
      <div className="absolute inset-0 grid-slate opacity-40 transition-opacity duration-500 group-hover:opacity-60" />
      <div className="relative z-10 space-y-5">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs tracking-[0.2em] uppercase ${badgeColor[color]}`}
          >
            {badge}
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-ink-200 to-transparent" />
        </div>
        <h3 className="font-display text-2xl text-ink-700">{title}</h3>
        <div className="space-y-4 text-ink-800">{children}</div>
      </div>
    </article>
  );
};

export default MethodCard;
