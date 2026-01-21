import React from 'react'
import { Link } from 'react-router';
function Cart({data}) {
  const {id, image, title, price}= data;
  return (
    <>
        {
          <Link to={`/product/${id}`} className=' mb-5 border p-5 rounded-md border-gray-300'>
              <img src={image} alt="" className='w-full h-50 transition-all hover:scale-110' />
                <div className='truncate'>{title}</div>
                <p>${price.toFixed(2)}</p>
          </Link>
          }
    </>
  )
}

export default Cart