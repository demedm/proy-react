import styles from "./Carrusel.module.css";
import { useRef } from "react";
import ItemProducto from "../Card/Item/Producto/ItemProducto";

function Carrusel({ items }) {
    const pistaRef = useRef(null);

    const mover = (direccion) => {
        const pista = pistaRef.current;
        if (!pista) return;

        pista.scrollBy({
            left: direccion * pista.clientWidth * 0.8,
            behavior: "smooth"
        });
    };

    return (
        <div className={styles.carrusel}>
            <button
                type="button"
                className={`${styles.boton} ${styles.izquierda}`}
                onClick={() => mover(-1)}
                aria-label="Anterior"
            >
                ‹
            </button>

            <div className={styles.pista} ref={pistaRef}>
                {items.map((item) => (
                    <div className={styles.slide} key={item.id}>
                        <ItemProducto {...item} />
                    </div>
                ))}
            </div>

            <button
                type="button"
                className={`${styles.boton} ${styles.derecha}`}
                onClick={() => mover(1)}
                aria-label="Siguiente"
            >
                ›
            </button>
        </div>
    );
}

export default Carrusel;