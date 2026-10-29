import Nav from "./Nav";

const Sidebar = () => {
  return (
    <aside className="flex flex-col justify-between bg-blue-50 min-w-52 max-w-52 p-5">
      <section className="flex flex-col gap-10">
        <div>Logo Section</div>
        <Nav />
      </section>
      <div>Settings / Profile</div>
    </aside>
  );
};

export default Sidebar;
