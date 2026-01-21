import React from 'react'
import { Link } from 'react-router'

function Footer() {
  return (
    <div className='bg-gray-800 text-white py-10 px-44 flex justify-between'>
      <div>Copyright © 2026 - MasterIT Store</div>
      <div className='flex gap-5'>
        <Link>Home</Link>
        <Link>Contact us</Link>
        <Link>About us</Link>
        <Link>Team and conditional</Link>
      </div>
    </div>
  )
}

export default Footer