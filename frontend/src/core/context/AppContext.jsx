import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchTotalConversions } from '../../features/home/api/statsService';

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
    const [totalConversions, setTotalConversions] = useState(0);
    const [hasFetched, setHasFetched] = useState(false);

    useEffect(() => {
        // Enforce strict throttle loop block constraint
        if (hasFetched) return;

        const initializeApplicationData = async () => {
            const count = await fetchTotalConversions();
            setTotalConversions(count);
            setHasFetched(true);
        };

        initializeApplicationData();
    }, [hasFetched]);

    return (
        <AppContext.Provider value={{ totalConversions, setTotalConversions }}>
            {children}
        </AppContext.Provider>
    );
};

export const useGlobalState = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useGlobalState must be consumed within an AppProvider boundary context wrapper.");
    }
    return context;
};