import styles from './Login.module.css';
import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const auth = getAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;

                console.log("Usuario logueado:", user);
                navigate("/");
            })
            .catch((error) => {
                console.error("Error en login:", error.code);
                alert("No se pudo iniciar sesión.");
            });
    };

    return (
        <form className={styles.form} onSubmit={handleLogin}>
            <h1 className={styles.titulo}>♥ Inicio de Sesión ♥</h1>

            <div className={styles.seccionForm}>
                <label className={styles.labelForm} htmlFor='email'>
                    Email
                </label>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.formInput}
                    required
                />
            </div>

            <div className={styles.seccionForm}>
                <label className={styles.labelForm} htmlFor='password'>
                    Contraseña
                </label>
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={styles.formInput}
                    required
                />
            </div>

            <button className={styles.botonSubmit} type="submit">
                Iniciar sesión
            </button>
        </form>
    );
}

export default Login;