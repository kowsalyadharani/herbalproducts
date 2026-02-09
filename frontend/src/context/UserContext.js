import { createContext, useContext,useEffect, useState } from "react";

const UserContext = createContext();


export const UserProvider = ({ children }) => {
    const [userId, setUserId] = useState(null);

    // ✅ Load userId from localStorage on refresh
    useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(storedUserId);
    }
  }, []);


    // ✅ logout
  const logout = () => {
    localStorage.clear();
    setUserId(null);
  };


    return(
        <UserContext.Provider value={{ userId, setUserId,logout }}>
            { children }
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);