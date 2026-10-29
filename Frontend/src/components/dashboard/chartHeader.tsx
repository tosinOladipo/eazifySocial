import { RiArrowDropDownLine } from "react-icons/ri";

const chartHeader = () => {
  return (
    <header className="flex justify-between pb-4">
      <h1 className="font-semibold text-lg">Impressions and Reach</h1>
      <button className="flex items-center bg-blue-500 text-white px-2 py-1 rounded-sm font-bold text-xxs">
        <span>Instagram</span>
        <RiArrowDropDownLine />
      </button>
    </header>
  );
};

export default chartHeader;
