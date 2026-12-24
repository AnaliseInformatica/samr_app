import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useNavbarContext } from "../../navbar";

const Users: React.FC = () => {
  const { setProps } = useNavbarContext();
  
  useEffect(
    () =>
      setProps(() => ({
        title: "Usuários",
      })),
    [setProps],
  );
  
  return <Outlet />;
};

export default Users;
