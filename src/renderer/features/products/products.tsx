import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useNavbarContext } from "../../navbar";

const Products: React.FC = () => {
  const { setProps } = useNavbarContext();

  useEffect(
    () =>
      setProps(() => ({
        title: "Produtos",
      })),
    [setProps],
  );

  return <Outlet />;
};

export default Products;
