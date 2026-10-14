import { Outlet, useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <Outlet />
    </>
  );
};

export default Home;
