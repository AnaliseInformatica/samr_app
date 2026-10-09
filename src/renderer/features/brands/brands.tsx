import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar";

const Brands: React.FC = () => {
  return (
    <div className="w-element w-body c1xwlf40">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default Brands;
