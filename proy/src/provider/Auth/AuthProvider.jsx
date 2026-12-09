import { useState, useEffect,  } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/config";
import { AuthContext } from "../../context/Auth/AuthContext";


//provider
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (email, password) => {
        return signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const logout = () => {
        return signOut(auth);
    };

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(
            auth,
            async (currentUser) => {

                try {
                    if (currentUser) {

                        const userRef = doc(
                            db,
                            "usuarios",
                            currentUser.uid
                        );

                        const userSnap = await getDoc(userRef);

                        const rol = userSnap.exists()
                            ? userSnap.data().rol
                            : "user";

                        setUser({
                            ...currentUser,
                            rol
                        });

                    } else {
                        setUser(null);
                    }

                } catch (error) {
                    console.error(
                        "Error al obtener el usuario:",
                        error
                    );
                    setUser(null);

                } finally {
                    setLoading(false);
                }
            }
        );

        return () => unsubscribe();

    }, []);

    const value = { user, loading, login, signup, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}