import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useNavbarContext } from "../../navbar";

const Quotes: React.FC = () => {
  const { setProps } = useNavbarContext();

  useEffect(
    () =>
      setProps(() => ({
        title: "Cotações",
      })),
    [setProps],
  );

  return <Outlet />;
};

export default Quotes;
