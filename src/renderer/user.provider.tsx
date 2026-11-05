import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import ResponseUserDTO from "./types/users/response-user.dto";

interface UserProviderNode {
  children: ReactNode;
}

const UserProviderContext = createContext<ResponseUserDTO | undefined>(
  undefined,
);

const UserProvider: React.FC<UserProviderNode> = ({ children }) => {
  const [user, setUser] = useState<ResponseUserDTO>();

  useEffect(() => {
    window.electron.get_user().then((data) => setUser(JSON.parse(data)));
  }, []);

  return (
    <UserProviderContext.Provider value={user}>
      {children}
    </UserProviderContext.Provider>
  );
};

export default UserProvider;

export function getUser() {
  return useContext(UserProviderContext);
}
