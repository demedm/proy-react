import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import { useCart } from "../../context/Cart/CartContext";
import { AuthProvider } from "../../provider/Auth/AuthProvider";
import { useAuth } from "../../context/Auth/AuthContext";

function Header() {
    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();
    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <div className={styles.contenedorCarrito}>
                <Link to="/carrito" className={styles.enlaceCarrito}> 🛒 {totalItems > 0 && <span className={styles.spanItemsCarrito}>{totalItems}</span>} </Link>
            </div>

            <div className={styles.contenedor}>

                <div className={styles.contenedorLogo}>
                    <Link to="/" className="logoLink">
                        <img className={styles.logo} src="/images/icon.png" alt="Icono de la página"></img>
                    </Link>
                </div>

                <nav className={styles.nav}>
                    <ul type="none" className={styles.listaNav}>
                        <li className={styles.lista_elemento}>
                            <Link to="/" className={styles.enlace}>
                                INICIO
                            </Link>
                        </li>

                        <li className={styles.listaElemento}>
                            <Link to="/productos" className={styles.enlace}>
                                NUESTROS PRODUCTOS
                            </Link>
                        </li>

                        <li className={styles.listaElemento}>
                            <Link to="#" className={styles.enlace}>
                                RESEÑAS
                            </Link>
                        </li>

                        <li className={styles.listaElemento}>
                            <Link to="/nosotros" className={styles.enlace}>
                                CONTACTO
                            </Link>
                        </li>
                        {user ? (<>
                            {user.rol === "admin" && (
                                <li className={styles.listaElemento}>
                                    <Link to="/gestion" className={styles.enlace}>
                                        GESTIONAR PRODUCTOS
                                    </Link>
                                </li>
                            )}

                            <span className="styles.mensajeBienvenida">¡Hola, {user.email}!</span>

                            <button onClick={logout} className={styles.botonSesion}>
                                Cerrar sesión
                            </button>

                        </>) : (
                            <li className={styles.listaElemento}>
                                <Link to="/login" className={styles.enlace}>
                                    ♥ INICIAR SESIÓN ♥
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>

            </div>
        </header>
    )
}

export default Header;