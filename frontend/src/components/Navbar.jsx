import { Link, useNavigate } from 'react-router-dom' ;
import { useCart } from '../context/CartContext';
import { FaCartShopping } from "react-icons/fa6";
import { BsShopWindow } from "react-icons/bs";
import { GiShoppingCart } from "react-icons/gi";
import { RiLogoutBoxRLine } from "react-icons/ri";

import { clearTokens, getAccessToken } from '../utils/auth';

function Navbar() {
    const {cartItems} = useCart() ;
    const navigate = useNavigate() ;
    
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    
    const isLoggedIn = !!getAccessToken();
    const handleLogout = () => {
       clearTokens();
       navigate('/login');
    };



    return (
        <nav className ='bg-white shadow-md px-6 py-4 flex justify-between items-center fixed w-full top-0 z-50'>
            <Link to='/' className ='text-2xl font-bold text-gray-800' >
                <BsShopWindow className ='inline text-green-600' size='25'/> Shoping
            </Link>

            <div className = 'flex items-center gap-6'>
                {!isLoggedIn ? (
                    <>
                        <Link to='/login' className = 'text-gray-800 cursor-pointer forn-medium'>
                           Login
                        </Link>
                        <Link to='/signup' className = 'text-gray-800 cursor-pointer forn-medium'>
                           Register
                       </Link>
                    </>

                ):(
                   <RiLogoutBoxRLine onClick = {handleLogout} size={22} className = 'text-red-600'/>
                )}
            </div>


            <Link to ='/cart' className ='relative text-gray-800 hover:text-gray-600 font-medium'>
                <GiShoppingCart className ='inline text-green-600' size='25'/>
                {cartCount > 0 && (
                    <span className ='absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center'>
                        {cartCount}
                    </span>
                )}
            </Link>

        </nav>
    )

};


export default Navbar ;