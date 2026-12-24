import { useEffect } from "react";
import { useNavbarContext } from "../../navbar";
import { Outlet } from "react-router-dom";

const Config: React.FC = () => {
  const { setProps } = useNavbarContext();

  useEffect(
    () =>
      setProps(() => ({
        title: "Configurações",
      })),
    [setProps],
  );

  return <Outlet />;
};

export default Config;
