import ItemEquipoList from "../../ItemList/Equipo/ItemList";
import styles from "./ItemListContainer.module.css";
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from "../../../../firebase/config";

function ItemEquipoListContainer({ Mensaje }) {
    const [items, setItems] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
            const integrantesDB = collection(db, "integrantes")
            
            getDocs(integrantesDB)
                .then((resp) => {
                    setItems(
                        resp.docs.map((doc) => {
                            return { ...doc.data(), id: doc.id }
                        })
                    );
                })
                .catch((error) => {
                    setError(error.message);
                })
                .finally(() => {
                    setCargando(false);
                });
        }, []);

    if (cargando) {
        return <p>Cargando recursos, por favor espere...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <>
            <h1 className={styles.titulo}>Conocé a nuestro equipo.</h1>
            <div>
                <ItemEquipoList listaItems={items}/>
            </div>
        </>
    );
}

export default ItemEquipoListContainer;