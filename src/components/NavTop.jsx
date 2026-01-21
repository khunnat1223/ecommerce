import React, { useState } from 'react'
import { NavLink, Link } from 'react-router'

function NavTop() {
    const [isNavActive, setIsNavActive] = useState(false);

    return (
        <>
            <div className='bg-blue-100 py-3 flex justify-between items-center  px-8 lg:px-40'>
                <div className='flex gap-3 items-center'>
                    <button onClick={()=>setIsNavActive(true)} className='md:hidden text-yellow-600'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
                        <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75ZM2 10a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                        </svg>
                    </button>
                    <h1 className='text-yellow-600 text-2xl font-bold'>KH</h1>
                </div>
                <ul className='hidden md:flex gap-8 '>
                    <li>
                        <NavLink to='/' className="hover:text-yellow-600 aria-[current=page]:underline decoration-yellow-600 aria-[current=page]:text-yellow-600">Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/product' className="hover:text-yellow-600 aria-[current=page]:underline decoration-yellow-600 aria-[current=page]:text-yellow-600">Product</NavLink>
                    </li>

                    <li>
                        <NavLink to='/contact' className="hover:text-yellow-600 aria-[current=page]:underline decoration-yellow-600 aria-[current=page]:text-yellow-600">Contact</NavLink>
                    </li>
                    <li>
                        <NavLink to='/about' className="hover:text-yellow-600 aria-[current=page]:underline decoration-yellow-600 aria-[current=page]:text-yellow-600">About</NavLink>
                    </li>
                </ul>
                <div className='flex gap-4'>
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    </button>
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>

                    </button>
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                    </button>
                </div>
            </div>
            
            {/* NavBar for Mini Screeen */}

            <div className={`${isNavActive ?'':'hidden'} absolute bg-gray-800 w-62 h-dvh top-0 text-white`}>
                <div onClick={()=>setIsNavActive(false)} className='flex justify-end'>
                    <button  className='border rounded-full py-1 px-3 border-gray-400 hover:bg-gray-600'>X</button>
                </div>
                <div className='mt-10'>
                    <ul className='w-full'>
                        <li className='py-2 px-1 hover:bg-gray-600 w-full rounded-md'> 
                            <Link>+ Home</Link>
                        </li>
                       <li className='py-2 px-1 hover:bg-gray-600 w-full rounded-md'> 
                            <Link>+ Product</Link>
                        </li>
                      <li className='py-2 px-1 hover:bg-gray-600 w-full rounded-md'> 
                            <Link>+ Product</Link>
                        </li>
                        <li className='py-2 px-1 hover:bg-gray-600 w-full rounded-md'> 
                            <Link>+ Product</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default NavTop