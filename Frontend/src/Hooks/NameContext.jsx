
import React, { createContext } from 'react';

export const NameContext = createContext();

export const ContextProvider = ({ children }) => {
    const data = "Kiki";

    return (
        <NameContext.Provider value={ data }>
            {children}
        </NameContext.Provider>
    );
};

export default NameContext