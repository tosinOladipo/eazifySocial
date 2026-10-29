const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => {
  return <div className="grid grid-cols-8 gap-4 p-4">{children}</div>;
};

export default WorkspaceLayout;
