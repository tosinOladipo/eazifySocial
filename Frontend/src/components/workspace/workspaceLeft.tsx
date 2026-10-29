import { cn } from "../../lib/utils";

const WorkspaceLeft = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={cn("col-span-2", className)}>{children}</div>;
};

export default WorkspaceLeft;
