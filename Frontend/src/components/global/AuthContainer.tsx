import { Outlet } from "react-router-dom";

const AuthContainer = () => {
  return (
    <main className="w-full h-screen grid grid-cols-1 md:grid-cols-5">
      {/* Visuals Section */}
      <div className="hidden md:col-span-2 md:flex md:flex-col md:items-center md:justify-center bg-blue-600 m-1 rounded-md">
        <div className="text-center space-y-4 px-8">
          <div className="flex items-center justify-center space-x-2">
            <img
              src="/logo.svg"
              alt="Logo"
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-2xl font-bold text-primary">Eazify Social</h1>
          </div>
          <h3 className="text-xl font-bold text-white">
            Streamline Your Interactions.
          </h3>
          <p className="text-light-gray text-sm w-100">
            Join a vibrant community where connections happen effortlessly.
            Track your moments and share your story with the world.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="col-span-1 md:col-span-3 flex items-center justify-center">
        <section className="flex flex-col items-center justify-center h-screen gap-4 w-[390px] mx-auto">
          <Outlet />
        </section>
      </div>
    </main>
  );
};

export default AuthContainer;
