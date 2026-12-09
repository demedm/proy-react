import styles from "./Inicio.module.css";
import { useEffect, useState } from "react";
import { readProductos } from "../../services/productosService";
import Carrusel from "../Carrusel/Carrusel";

function Inicio() {
    const [ofertas, setOfertas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        readProductos()
            .then((resp) => setOfertas(resp.filter((p) => p.oferta)))
            .catch((err) => setError(err.message))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) return <p>Cargando ofertas...</p>;
    if (error) return <p>Error: {error}</p>;
    if (ofertas.length === 0) return null;

    return (
        <>
            <section className={styles.seccionPresentacion}>
                <h1 className={styles.titulo}>
                    <strong>♥ Bienvenido! ♥</strong>
                </h1>
                <div className={styles.cardBienvenida}>
                    <img src="https://i.ibb.co/fGPhd0MT/Hello-Kitty-GIF.gif" alt="Hello Kitty dándote la bienvenida ♥" className={styles.imagenBienvenida} />
                    <div className={styles.contenedorTextoBienvenida}>
                        <p className={styles.mensajeBienvenida}>
                            <strong>En MinisPlushies podrás encontrar los peluches más hermosos</strong>
                        </p>
                        <br/>
                        <p className={styles.subMensajeBienvenida}><strong>Te animamos a descubrir nuestros productos seleccionados con amor ♥</strong></p>
                    </div>
                </div>
            </section>
            <h1 className={styles.titulo}>¡Ofertas imperdibles!</h1>
            <Carrusel items={ofertas} />
        </>
    );
}

export default Inicio;