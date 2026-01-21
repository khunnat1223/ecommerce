import React from 'react'

function About() {
  return (
    <div className='lg:flex gap-10 my-20 w-[80%] mx-auto'>
        <img className='rounded-2xl w-full lg:w-1/2' src="https://react-ecommerce-iota-ruddy.vercel.app/assets/about_us-DoOIOvPs.jpg" alt="" />
        <div>
            <h1 className='text-4xl font-bold mb-10'>Our Story</h1>
            <p className='text-justify'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem minus modi ipsum placeat molestiae ipsa perspiciatis! Recusandae minus magni tempora officiis porro culpa, quas iste possimus eius odit. Facere nostrum corrupti pariatur eligendi excepturi dolorem minus autem reiciendis sequi architecto a illo hic temporibus voluptatibus, similique enim dignissimos deserunt cupiditate!</p>
        </div>
    </div>
  )
}

export default About