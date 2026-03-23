import React, { createContext, useState } from "react";

interface UserContextType {
  user: { name: string };
  dispatch: (name: string) => void;
}

interface UserProviderProps {
  children: React.ReactNode;
}

const UserContext = createContext<UserContextType>({
  user: { name: "" },
  dispatch: () => {},
});

const UserProvider = ({ children }: UserProviderProps) => {
  const [name, setName] = useState("Jinwoo Kim");

  const value = { user: { name }, dispatch: setName };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

const UserConsumer = UserContext.Consumer;

export { UserConsumer, UserProvider };
export default UserContext;
