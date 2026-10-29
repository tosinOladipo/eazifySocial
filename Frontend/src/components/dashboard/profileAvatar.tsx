import avatar from "../../assets/images/avatar-1.png";
import { PiGear } from "react-icons/pi";
import { IoIosArrowDown } from "react-icons/io";
import { useLogoutApiMutation } from "../../lib/redux/api-slices/auth.apislice";
import { useDispatch } from "react-redux";
import { clearCredentials } from "../../lib/redux/slices/auth.slice";

const ProfileAvatar = () => {
  const [logoutApi] = useLogoutApiMutation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
      dispatch(clearCredentials());
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center gap-2 mt-4">
      <div className="w-15 h-15 rounded-full">
        <img src={avatar} alt="avatar" className="rounded-full" />
      </div>
      <section className="flex flex-col">
        <h1 className="text-center font-semibold">Tosin Smith</h1>
        <p className="text-center text-xxs">tosin@mail.com</p>
      </section>
      <section
        onClick={handleLogout}
        className=" flex items-center gap-1 bg-white rounded-xl p-1 pr-2 cursor-pointer"
      >
        <div className="w-4 h-4 rounded-full bg-green-600 text-white flex items-center justify-center">
          <PiGear size={12} />
        </div>
        <span className="text-xxs">Logout</span>
        <IoIosArrowDown size={12} />
      </section>
    </div>
  );
};

export default ProfileAvatar;
