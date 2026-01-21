import React, { useEffect, useState } from 'react'
import Cart from '../components/Cart'
import { Link } from 'react-router';
function Home() {
 const [products , setProducts] = useState([]);
      useEffect(()=>{
        const fetchData = async () => {
            const rs = await fetch('https://fakestoreapi.com/products?limit=8')
            const data = await rs.json();
            setProducts(data);
            console.log(data)
        }
        fetchData();
      },[])
      
  return (
    <div>
      <div className='bg-yellow-100 text-center flex justify-center items-center h-dvh'>
        <div className='space-y-2'>
          <h2 className='font-bold text-2xl font-test'>New Collection</h2>
          <h1 className='font-black text-4xl'>Luxury Without Labels</h1>
          <p>Explore new-in product and best sellers</p>
          <button className='bg-black text-white cursor-pointer py-2 px-4 rounded-md'>View Colloection</button>
        </div>
      </div>
      
      {/* Product Info */}

      <div className='pt-20'>
        <h1 className='text-center font-bold text-2xl font-test'>Best Sellers</h1>
        <p className='text-center'>Explore our best seller products</p>

       <div className='grid grid-cols-4 mx-auto gap-10 px-52 mt-20'>
          {
            products.map(item =>(
              <Cart key={item.id} data={item} ></Cart>
            ))
          }
        </div>
        <div className='text-center my-10 '>
           <Link to='/product' className='border px-6 py-1 rounded-md text-lg font-medium hover:bg-gray-800 hover:text-white transition-all duration-500'>Eplore More</Link>
        </div>
      </div>
    </div>
  )
}

export default Home