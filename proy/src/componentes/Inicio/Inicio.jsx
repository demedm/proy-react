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
            <h1 className={styles.titulo}>¡Ofertas imperdibles!</h1>
            <Carrusel items={ofertas} />
        </>
    );
}

export default Inicio;