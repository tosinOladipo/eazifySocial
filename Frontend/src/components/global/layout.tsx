import Sidebar from "./Sidebar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen text-xs tracking-tight">
      <Sidebar />
      <main className="flex-1 overflow-auto tracking-tighter">{children}</main>
    </div>
  );
};

export default Layout;
