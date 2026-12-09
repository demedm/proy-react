import ItemProductoList from "../../ItemList/Productos/ItemList";
import styles from "./ItemListContainer.module.css";
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from "../../../../firebase/config";
import { readProductos } from "../../../../services/productosService";

function ItemProductoListContainer({ Mensaje, soloOfertas = false }) {
    const [items, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readProductos()
            .then((resp) => {
                setProductos(
                    resp
                );
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, [soloOfertas]);

    if (cargando) {
        return <p className={styles.mensaje}>Cargando recursos, por favor espere...</p>;
    }
    if (error) {
        return <p className={styles.mensaje}>Error: {error}</p>;
    }

    return (
        <>
            <br></br>
            <h1 className={styles.tittle}>{Mensaje}</h1>
            <br></br>
            <h3 className={styles.mensaje}>Selección de los productos más vendidos!</h3>
            <div>
                <ItemProductoList listaItems={items}/>
            </div>
        </>
    );
}

export default ItemProductoListContainer;