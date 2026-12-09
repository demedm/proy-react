import styles from './Registro.module.css';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/Auth/AuthContext";

const Registro = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await signup(email, password);
            navigate("/");

        } catch (error) {
            setError(
                "No se pudo crear la cuenta. Verificá los datos."
            );
            console.error(error);
        }
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h1 className={styles.titulo}>♥ Registro de Usuario ♥</h1>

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
                    minLength={6}
                />
            </div>

            {error && <p>{error}</p>}

            <button className={styles.botonSubmit} type="submit">
                Registrarse
            </button>

        </form>
    );
};

export default Registro;