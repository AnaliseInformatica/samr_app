import { createContext, ReactNode, useContext, useState } from "react";

interface NavbarNode {
  children: ReactNode;
}

type NavbarProps = {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
};

type NavbarContextType = {
  props: NavbarProps;
  setProps: React.Dispatch<React.SetStateAction<NavbarProps>>;
};

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const useNavbarContext = () => {
  const context = useContext(NavbarContext);
  if (!context) {
    throw new Error("useNavbarContext deve ser usado com <Navbar>");
  }
  return context;
};

const Navbar: React.FC<NavbarNode> = ({ children }) => {
  const [props, setProps] = useState<NavbarProps>({});

  return (
    <NavbarContext.Provider value={{ props, setProps }}>
      {children}
    </NavbarContext.Provider>
  );
};

export default Navbar;
