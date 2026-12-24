import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useNavbarContext } from "../../navbar";

const Suppliers: React.FC = () => {
  const { setProps } = useNavbarContext();
  
  useEffect(
    () =>
      setProps(() => ({
        title: "Fornecedores",
      })),
    [setProps],
  );

  return <Outlet />;
};

export default Suppliers;
