import { useCart } from "../context/CartContext";
import { FaLuggageCart } from "react-icons/fa";
import { CiCircleMinus } from "react-icons/ci";
import { CiCirclePlus } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";
import { Link } from 'react-router-dom';

function CartPage() {
    
    const { cartItems, total, removeFromCart, updateQuantity } = useCart() ;
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    // Get total from back

    // const total = cartItems.reduce(
    //     (acc, item) => acc + item.price * item.quantity,  0
    //     // this is the logic
    // );

    return (
        <div className ='pt-20 min-h-screen bg-gray-100 p-8'>
            {/* <h1 classname ='text-3xl font-bold mb-6 text-center'><FaLuggageCart className ='inline'/> Shoping Cart</h1>
                */}
               {cartItems.length === 0 ? (
                <p className ='text-center text-gray-600'>Your cart is empty!</p>
               ):(
                <div className ='max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md'>
                    {cartItems.map((item) => (
                        <div
                           key ={item.id}
                           className ='flex items-center justify-between mb-4'
                        >
                            <div className ='flex items-center gap-4'>
                                {item.product_image && (
                                    <img
                                        src={`${BASEURL}${item.product_image}`}
                                        alt = {item.product_name}
                                        className ='w-20 h-20 object-cover rounded'
                                    />
                                )}

                            </div>
                             
                            <div>
                                <h2 className ='text-lg font-semibold'>
                                    {item.product_name}
                                </h2>
                                <p className ='text-gray-600'>
                                    <span className ='mr-3'>AED</span>{item.product_price} 
                                </p>
                            </div>

                            <div className ='flex items-center gap-3'>
                                <button className ='bg-gray-300 px-3 py-1 rounded'
                                    onClick={() => 
                                        updateQuantity(
                                            item.id,
                                            item.quantity - 1
                                        )
                                    }

                                >
                                    <CiCircleMinus  className ='inline' size='20'/>
                                </button>

                                <span>{item.quantity}</span>

                                <button className ='bg-gray-300 px-3 py-1 rounded'
                                    onClick = {() => 
                                       updateQuantity(
                                        item.id,
                                        item.quantity + 1
                                       )
                                    }
                                >
                                    <CiCirclePlus  className ='inline' size='20'/>
                                </button>

                                <button className ='text-red-500'
                                    onClick ={() => removeFromCart(item.id)}
                                >
                                    
                                    <MdDeleteForever className ='inline cursor-pointer' size='25'/>
                                </button>

                            </div>

                        </div>
                    ))}

                    <div className ='border-t pt-4 mt-4 flex justify-between items-center'>
                        <h2 classname ='text-xl font-bold'>Total : </h2>
                        <p className ='text-xl font-semibold'><span className ='text-sm font-bold mr-1 text-gray-600'>UAE</span>
                           {total}
                        </p>

                        <Link to ='/checkout' className ='bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-300 hover:text-green-700 transition duration-300'>
                            Proceed to checkout
                        </Link>

                    </div>

                </div>
               )}

        </div>
    )


}



export default CartPage;