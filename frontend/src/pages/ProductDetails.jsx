import {useParams} from 'react-router-dom' ;
import {useEffect, useState} from 'react' ;
import { useCart } from '../context/CartContext';
import { FaCartShopping } from "react-icons/fa6";

import { FaLuggageCart } from "react-icons/fa";

function ProductDetails() {
    const {id} = useParams();
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { addToCart } = useCart() ;

    useEffect(() => {
        fetch(`${BASEURL}/api/products/${id}/`)
            
            .then((response) => {
                 if(!response.ok) {
                    throw new Error("Field to fetch product details") ;
                }
                
                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, [id, BASEURL]);
    // id, BASEURL as dependencies

    if (loading) {
        return <div>Loading...</div>;
    }
    if (error){
        return <div>Error: {error}</div>;
    }
    if (!product) {
        return <div>No product found</div>;
    }


    const handleAddToCart = () => {
        if (!localStorage.getItem('access_token')) {
            window.location.href = '/login' ;
            return;
        }
        addToCart(product.id);
        // alert("Product added to cart!");
    }

    return (
        <div className ='min-h-screen bg-gray-100 flex justify-center items-center py-10'>
            <div className ='bg-white rounded-2xl shadow--lg p-8 max-w-3xl w-full'>
                <div className ='flex flex-col md:flex-row gap-8'>
                    <img
                        src={`${product.image}`}
                        alt={product.name}
                        className ='w-full md:w-1/2 h-auto object-cover rounded-lg' 
                    />
                    <div className ='flex-1'>
                        <h1 className ='text-3xl font-bold text-gray-800 mb-4'>{product.name}</h1>
                        <p className ='text-gray-600 mb-4'>{product.description}</p>
                        <p className ='text-2xl font-semibold text-green-600 mb-6'>{product.price}<span className ='ml-2 text-sm text-gray-600'>UAE</span></p>
                        
                        <button 
                            // onClick = {()=> addToCart(product.id)} 
                            onClick = {handleAddToCart}
                            className ='w-full bg-green-600 text-white hover:bg-green-300 hover:text-green-700 font-bold cursor-pointer px-6 py-2 rounded-lg hover:bg-blue-700 transition'>
                            Add To Cart <FaCartShopping className ='inline' size='20'/>
                        </button>

                        <div className ='mt-4'>
                            <a
                                href="/"
                                className ='text-green-600 hover:underline'
                            >
                                &larr; Back To Home
                            </a>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}


export default ProductDetails;