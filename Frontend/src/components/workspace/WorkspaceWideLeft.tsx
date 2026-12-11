import { cn } from "../../lib/utils";

const WorkspaceWideLeft = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={cn("col-span-6", className)}>{children}</div>;
};

export default WorkspaceWideLeft;
