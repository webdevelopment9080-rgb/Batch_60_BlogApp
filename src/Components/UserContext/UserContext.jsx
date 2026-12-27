

import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {



    // {
    //     name: "Ali",
    //     age: 22
    // }

    
    const [user, setUser] = useState({
        name: "Ali",
        age: 22
    });

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );

};

