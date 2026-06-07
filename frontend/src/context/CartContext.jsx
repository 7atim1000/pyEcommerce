import { createContext, useContext, useState, useEffect } from 'react' ;
import { authFetch, getAccessToken } from '../utils/auth';

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [cartItems, setCartItems ] = useState([]);
    const [total, setTotal] = useState(0);

    // Fetch cart
    const fetchCart = async () => {
        try{
        // Logic
            // const res = await fetch(`${BASEURL}/api/cart/`)
            const res = await authFetch(`${BASEURL}/api/cart/`)
            // if (!res.ok) {
            //    throw new Error('Field fetch cart');
            // }
            const data = await res.json() ;
            setCartItems(data.items || []);
            setTotal(data.total || 0);


        } catch(error) {
            console.error("Error fetching cart!", error);
        }

    }

    useEffect(() => {
        fetchCart();
    }, [])



const addToCart = async (productID) => {
    console.log("=== addToCart START ===");
    console.log("Product ID:", productID);
    console.log("BASEURL:", BASEURL);
    
    const token = localStorage.getItem('access_token');
    console.log("Token before request:", token ? token.substring(0, 50) + "..." : "MISSING");
    
    try {
        const response = await authFetch(`${BASEURL}/api/cart/add/`, {
            method: 'POST',
            body: JSON.stringify({ product_id: productID })
        });
        
        console.log("Response status:", response.status);
        console.log("Response headers:", response.headers);
        
        const data = await response.json();
        console.log("Response data:", data);
        
        if (!response.ok) {
            alert(data.detail || 'Failed to add');
            return;
        }
        
        fetchCart();
    } catch (error) {
        console.error("Error:", error);
        alert("Failed to add item to cart");
    }
};



    // const addToCart = async(productID) => {
        
    //     try {
    //        await authFetch(`${BASEURL}/api/cart/add/`, {
    //            method: 'POST',
    //            headers: {
    //             "Content-Type" : "application/json",
    //            },
               
    //            body : JSON.stringify({ product_id: productID})
    //        });
           
    //        fetchCart();
            
    //     } catch (error) {
    //         console.error("Error adding to cart!", error);
    //     }
    // }


    // const addToCart = (product) => {
    //     const existing = cartItems.find((item) => item.id === product.id) ;
    //     if (existing) {

    //         setCartItems(
    //             cartItems.map((item) => // Ternary Operator
    //                 item.id === product.id
    //                     ?
    //                     { ...item, quantity: item.quantity + 1 }
    //                     :
    //                     item
    //             )

    //         );
            
    //     } else {
    //         setCartItems([...cartItems, {...product, quantity: 1}]);
    //     }
    // };

    

    // Remove product from cart
    const removeFromCart = async(itemId) => {
        try {
            // Logic
            await authFetch(`${BASEURL}/api/cart/remove/`, {
                method: "POST",
                headers: {
                   "Content-Type": "application/json",
                },
                body: JSON.stringify({ item_id: itemId})
            });

            fetchCart();

        } catch (error) {
            console.error("Error removing from cart:", error);    
        }
    }
    
    // const removeFromCart = (id) => {
    //     setCartItems( cartItems.filter((item) => item.id !== id )) ;
    // };


    // Update quantity
    const updateQuantity = async(itemId, quantity) => {
        if (quantity < 1 ) {
            await removeFromCart(itemId);
            return;
        }

        try {
            await authFetch(`${BASEURL}/api/cart/update/`, {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json", 

                },
                body: JSON.stringify({item_id: itemId, quantity }),
            });

            fetchCart();

        } catch (error) {
            console.error("Error updating quantity:", error); 
        }

    } 
    // const updateQuantity = (id, quantity) => {
        
    //     if (quantity < 1) return;
    //     setCartItems(
    //         cartItems.map((item) => 
    //            item.id === id ? {...item, quantity} : item
    //         )
    //     );

    // };

    
    // For Orders > CheckoutPage
    const clearCart = () => {
        setCartItems([]);
        setTotal(0);
    }


    return (
        <CartContext.Provider
          value={{ cartItems, total, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );


}


export const useCart = () => useContext(CartContext)