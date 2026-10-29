import { cn } from "../../lib/utils";

const WorkspaceRight = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={cn("col-span-6", className)}>{children}</div>;
};

export default WorkspaceRight;
