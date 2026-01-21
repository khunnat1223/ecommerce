import React, { useState } from 'react'

function Contact() {
    const [form , setForm] = useState({
        name: '',
        phone: '',
        message:''
    })

    const handleChange= (e) =>{
        setForm({
            ...form,
            [e.target.name]: [e.target.value]
        })
    }
    const [submitData, setSubmitData] = useState(null)
    
    const handleSubmit=(e)=>{
        e.preventDefault()
        setSubmitData(form)
    }
    return (
        <>
            <div className='w-xl  mx-auto my-10 p-5 border border-gray-300'>
                <h1 className='text-3xl font-bold text-center'>Contact us</h1>
                <form action="">
                    <div className='my-5'>
                        <label htmlFor="">Name <span className='text-red-500'>*</span></label>
                        <input type="text" name='name' onChange={handleChange} placeholder='Enter your name' className='w-full border h-10 px-4 border-gray-300' />
                    </div>
                     <div className='my-5'>
                        <label htmlFor="">Phone <span className='text-red-500'>*</span></label>
                        <input type="text" name='phone' onChange={handleChange} placeholder='Enter your name' className='w-full border h-10 px-4 border-gray-300' />
                    </div>
                     <div className='my-5'>
                        <label htmlFor="">Message <span className='text-red-500'>*</span></label>
                        <textarea placeholder='Enter your name' name='message' onChange={handleChange} className='w-full border h-10 px-4 border-gray-300'></textarea>
                    </div>
                    <button onClick={handleSubmit} className='bg-yellow-500 w-full py-2 text-white hover:bg-amber-600 transition-all duration-300'>Submit</button>
                </form>
                {
                    submitData && (
                        <div className='mt-10'>
                            <h1>=====================Show Data===================</h1>
                            <p>Name:{submitData.name} </p>
                            <p>Phone:{submitData.phone} </p>
                            <p>Message:{submitData.message} </p>
                        </div>
                    )
                }
                
            </div>
        </>
    )
}

export default Contact