import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../../lib/redux/store";
import { setBrandInfo } from "../../../lib/redux/slices/brand.slice";

const BrandDropdown = () => {
  const brandState = useSelector((state: RootState) => state.brand.brand);
  const dispatch = useDispatch();

  return (
    <details className="dropdown dropdown-end">
      <ul className="menu dropdown-content bg-white rounded-box z-1 p-2 shadow-sm text-xxs">
        <li>
          <Link
            onClick={() => {
              dispatch(setBrandInfo(brandState.brandInfo));
            }}
            to="/brands/edit-brand"
          >
            Edit
          </Link>
        </li>
        <li>
          <a>Delete</a>
        </li>
      </ul>
    </details>
  );
};

export default BrandDropdown;
