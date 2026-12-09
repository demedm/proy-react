import styles from "./FormularioProducto.module.css";

function FormularioProducto({ datosForm, handleChange, handleSubmit, modoEdicion = false, onCancelar }) {
    return (
        <>
            <form className={styles.form} onSubmit={handleSubmit}>
                <h3>
                    {modoEdicion ? "Editar producto" : "Agregar nuevo producto"}
                </h3>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="id">
                        ID
                    </label>
                    <input className={styles.formInput}
                        type="text" name="id"
                        placeholder="EJ: 01"
                        value={datosForm.id}
                        onChange={handleChange}
                        disabled={modoEdicion}
                        required
                    />
                </div>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="nombre">
                        Nombre
                    </label>
                    <input className={styles.formInput}
                        type="text" name="nombre"
                        placeholder="EJ: Peluche Oso Polar Cariñoso"
                        value={datosForm.nombre}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="precio">
                        Precio
                    </label>
                    <input className={styles.formInput}
                        type="number" name="precio"
                        placeholder="EJ: 15000"
                        value={datosForm.precio}
                        onChange={handleChange}
                        min="0.01"
                        step="0.01"
                        required
                    />
                </div>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="stock">
                        Stock disponible
                    </label>
                    <input className={styles.formInput}
                        type="number" name="stock"
                        placeholder="EJ: 10"
                        onChange={handleChange}
                        min="0"
                        step="1"
                        required
                    />
                </div>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="imagen">
                        Imagen del producto (URL)
                    </label>
                    <input className={styles.formInput}
                        type="url" name="imagen"
                        placeholder="EJ: https://imagen/imagen.jpeg"
                        value={datosForm.imagen}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="detalles">
                        Detalles
                    </label>
                    <textarea
                        id="detalles"
                        name="detalles"
                        value={datosForm.detalles}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.seccionForm}>
                    <label className={styles.labelForm} htmlFor="oferta">
                        ¿Producto en oferta?
                    </label>
                    <input
                        id="oferta"
                        type="checkbox"
                        name="oferta"
                        checked={datosForm.oferta}
                        onChange={handleChange}
                    />
                </div>

                <button className={styles.botonSubmit} type="submit">
                    { modoEdicion ? "Actualizar producto" : "Guardar Producto" }
                </button>

                {
                    modoEdicion && (
                        <button type="button" onClick={onCancelar}>
                            Cancelar edición
                        </button>
                    )
                }
            </form>
        </>
    );
}

export default FormularioProducto;