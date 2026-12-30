import { CircleHelp, ShieldAlert, ShieldCheck } from "lucide-react";
import type { ProjectStatus } from "../../column";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  size?: "sm" | "md";
  className?: string;
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  verified: "Terverifikasi",
  partial: "Terverifikasi sebagian",
  unverified: "Belum terverifikasi publik",
};

const STATUS_CLASSES: Record<ProjectStatus, string> = {
  verified: "bg-emerald-50 text-emerald-700 border-emerald-200",
  partial: "bg-amber-50 text-amber-700 border-amber-200",
  unverified: "bg-slate-100 text-slate-600 border-slate-200",
};

const ProjectStatusBadge = ({
  status,
  size = "sm",
  className = "",
}: ProjectStatusBadgeProps) => {
  const Icon =
    status === "verified"
      ? ShieldCheck
      : status === "partial"
        ? ShieldAlert
        : CircleHelp;

  const sizeClasses =
    size === "md"
      ? "px-3 py-1 text-xs gap-1.5"
      : "px-2.5 py-1 text-[11px] gap-1";
  const iconSize = size === "md" ? 14 : 12;

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-semibold font-sans ${STATUS_CLASSES[status]} ${sizeClasses} ${className}`}
    >
      <Icon size={iconSize} className="shrink-0" />
      {STATUS_LABELS[status]}
    </span>
  );
};

export default ProjectStatusBadge;
