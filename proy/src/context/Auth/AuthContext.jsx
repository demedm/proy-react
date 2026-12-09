import { createContext, useContext, useState, useEffect } from "react";

//contexto
export const AuthContext = createContext();

//consumer
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
};