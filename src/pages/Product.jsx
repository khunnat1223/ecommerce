import React from 'react'
import Cart from '../components/Cart'
import { useState, useEffect } from 'react';
function Product() {
   const [products , setProducts] = useState([]);
        useEffect(()=>{
          const fetchData = async () => {
              const rs = await fetch('https://fakestoreapi.com/products')
              const data = await rs.json();
              setProducts(data);
              console.log(data)
          }
          fetchData();
        },[])
  return (
    <>
        <h1 className='py-10 text-center uppercase text-3xl'>All Product</h1>
        <div className='grid grid-cols-4 mx-auto gap-10 px-52'>
          {
            products.map(item =>(
              <Cart key={item.id} data={item} ></Cart>
            ))
          }
        </div>
    </>
  )
}

export default Product