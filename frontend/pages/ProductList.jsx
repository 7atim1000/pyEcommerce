import {useEffect, useState} from 'react' ;
// useState used to store the fetched data and loading state
// useEffect used to fetch the data when the component mounts 
import ProductCard from '../components/ProductCard' ;


function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

    useEffect(() => {
        fetch(`${BASEURL}/api/products/`)
        .then ((response) => {
            if (!response.ok) {
                throw new Error("Field to fetch products!");
            }

            return response.json();
        })

        // Fetch the data
        .then((data)=>{
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            setError(error.message);
            setLoading(false);
        });

    }, []);
    //[] Used for dependencies

    if (loading) {
        return <div>Loading...</div>
    }
    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <div className ='min-h-screen bg-gray-100'>
            <h1 className = 'text-3xl font-bold text-center py-6 bg-white shadow-md'>Product List</h1>

            <div className = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg-grid-cols-4 gap-6 p-6'>
                {/* Logic */}
                {products.length > 0 ? (
                    products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ):(
                    <p className ='text-center col-span-full'>No Products available.</p>
                )}
            </div>
            
        </div>
    )

}


export default ProductList;