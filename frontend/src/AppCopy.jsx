import {useState, useEffect} from 'react'
function App() {
  // const [message, setMessage] = useState('');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // fetch('http://127.0.0.1:8000/api/')
    fetch('http://127.0.0.1:8000/api/products/')
    .then(response => response.json()) // FETCH ON JSON
    // .then(data => setMessage(data.message))
    .then(data => setProducts(data.message))
    .catch(error => console.error('Error fetching message'))
  }, []);

  return (
    // <div>
    //   <h1>Message FROM Backend:</h1>
    //   <p>{message || 'Loading...'}</p>
    // </div>
    <div className='min-h-screen bg-gray-100 text-gray-200'>
      <h1 className='underline text-red-600'>Product Tables</h1>
      <div className ='container mx-auto p-4'>
        {/* {products.map(product => (
          <div key={product.id} className ='bg-white p-4 rounded shadow mb-4'>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>{product.price}</p>

          </div>
        ))
        } */}

      </div>
    </div>
  );
}
export default App;