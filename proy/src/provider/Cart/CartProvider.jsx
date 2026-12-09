import { CartContext } from "../../context/Cart/CartContext";
import { useState } from "react";

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([]);

    const addToCart = (product, quantity) => {
        console.log("agregando:", product, "cantidad:", quantity);
        const itemInCart = cart.find(item => item.id === product.id); // caso 1

        if (itemInCart) { // caso 2 
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
            setCart(updatedCart);
        } else {
            setCart(prevCart => [
                ...prevCart, 
                { ...product, quantity }
            ]);
        }
    }

    const clearCart = () => {
        setCart([]);
    }

    const getCartQuantity = () => {
        return cart.reduce(
        (total, item) => total + item.quantity,
        0
        );
    }

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + item.precio * item.quantity, 0);
    }

    return(
	<CartContext.Provider
	   value={{
	      cart,
	      addToCart,
	      clearCart,
	      getCartQuantity,
	      getCartTotal
	   }}
	>
	   {children}
	</CartContext.Provider>
    );
}