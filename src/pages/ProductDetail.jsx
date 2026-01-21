import React, { useEffect } from 'react'
import { Link, Route, useParams } from 'react-router'
import { useState } from 'react';
function ProductDetail() {
  const route = useParams();
  const [products, setProducts] = useState({});
  const [count, setCount] = useState(1);
  useEffect(() => {
    const fetchData = async () => {
      const rs = await fetch(`https://fakestoreapi.com/products/${route.id}`)
      const data = await rs.json();
      setProducts(data);
      console.log(data)
    }
    fetchData();
  }, [])

  const decrese = ()=>{
    if (count > 1) {
      setCount(count-1)
    }
  }
  return (
    <>
      <div className='bg-blue-50 py-1 px-10 lg:px-52'>
        <Link to='/'>Home &#10095; </Link>
        <Link to='/product'>Product &#10095; </Link>
        <b>{products.title}</b>
      </div>
      <div className='grid grid-cols-2 gap-10 px-52 mt-10'>
        <div className='border mx-auto p-10 rounded-md'>
          <img className='w-full' src={products.image} alt="" />
        </div>
        <div>
          <div>
            <h2 className='uppercase text-xl'>{products.category}</h2>
            <h1 className='proportional-nums text-3xl'>{products.title}</h1>
            <p className='font-bold text-2xl'>{products.price}$</p>
          </div>
          <div className='flex gap-5 justify-start my-5'>
            <div className='w-30 border flex justify-around rounded-md py-1 text-xl'>

              <button onClick={decrese}>-</button>
              <span>{count}</span>
              <button onClick={()=>(setCount(count+1))}>+</button>

            </div>
            <div>
              <button className='bg-yellow-500 py-2 px-5 rounded-md hover:bg-amber-200'>Add to Cart</button>
            </div>
          </div>
           <hr />
            <p>{products.description}</p>
        </div>
      </div>

    </>
  )
}

export default ProductDetail