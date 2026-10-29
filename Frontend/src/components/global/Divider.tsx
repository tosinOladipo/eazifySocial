import { cn } from "../../lib/utils";

export default function Divider({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-full items-center gap-3", className)}>
      <span className="h-px flex-1 bg-gray-200" />

      <span className="text-[10px] font-normal leading-none text-gray-400">
        OR
      </span>

      <span className="h-px flex-1 bg-gray-200" />
    </div>
  );
}
