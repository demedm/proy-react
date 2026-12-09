import styles from "./Cart.module.css";
import {useCart} from "../../context/Cart/CartContext";


function Cart() {
    const { cart, clearCart, getCartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className={styles.contenedorCarrito}>
                <h1 className={styles.titulo}>El carrito está vacío</h1>
                <p>Agrega productos para continuar la compra.</p>
            </div>
        );
    }

    return (
        <div className={styles.contenedorCarrito}>
            <h1 className={styles.titulo}>Carrito de Compras</h1>
            <div className={styles.contenedorItems}>
                {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <h4>{item.nombre}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Precio unitario: ${item.precio}</p>
                    <p>Subtotal: ${item.precio * item.quantity}</p>
                </div>
            ))}
            </div>
            <hr />
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <button className={styles.vaciar} onClick={clearCart}>Vaciar Carrito</button>
        </div>
    );
}

export default Cart;