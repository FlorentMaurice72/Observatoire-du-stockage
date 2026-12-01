interface CalloutBoxProps {
  type: "retenir" | "vigilance" | "info" | "legal";
  title?: string;
  children: React.ReactNode;
}

const calloutConfig = {
  retenir: {
    border: "border-l-blue-500",
    bg: "bg-blue-50/60",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    defaultTitle: "À retenir",
    titleColor: "text-blue-800",
    textColor: "text-slate-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm.75 4.75a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5zM10 13a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
    ),
  },
  vigilance: {
    border: "border-l-amber-400",
    bg: "bg-amber-50/60",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    defaultTitle: "Point de vigilance",
    titleColor: "text-amber-800",
    textColor: "text-slate-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
      </svg>
    ),
  },
  info: {
    border: "border-l-slate-400",
    bg: "bg-slate-50/80",
    iconBg: "bg-slate-100",
    iconColor: "text-slate-500",
    defaultTitle: "À noter",
    titleColor: "text-slate-700",
    textColor: "text-slate-600",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
      </svg>
    ),
  },
  legal: {
    border: "border-l-orange-400",
    bg: "bg-orange-50/60",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    defaultTitle: "Avertissement",
    titleColor: "text-orange-800",
    textColor: "text-slate-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
      </svg>
    ),
  },
};

export default function CalloutBox({ type, title, children }: CalloutBoxProps) {
  const config = calloutConfig[type];

  return (
    <div className={`border-l-4 ${config.border} ${config.bg} rounded-r-xl px-5 py-4 my-6`}>
      <div className={`flex items-center gap-2 font-semibold text-sm mb-2 ${config.titleColor}`}>
        <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${config.iconBg} ${config.iconColor} shrink-0`}>
          {config.icon}
        </span>
        <span>{title ?? config.defaultTitle}</span>
      </div>
      <div className={`text-sm leading-relaxed ${config.textColor}`}>{children}</div>
    </div>
  );
}
