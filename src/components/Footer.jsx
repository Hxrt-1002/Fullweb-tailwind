import React from 'react'

const Footer = () => {
    return (
        <footer className='bg-gradient-to-r from-black to-red-700 text-white shadow-lg'>
            <div className='container mx-auto px-15 py-10'>
                <div className='grid grid-cols-3 gap-10'>
                    <div className=''>
                        <b>About us.</b>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam assumenda voluptatum dolores vel odio, nemo accusantium odit quo quam iusto ad aspernatur, natus facere debitis laboriosam numquam esse tenetur labore.</p>
                    </div>
                    <div className=''>
                        <b>Address</b>
                        <p><a href="#" className=''>Address 1</a></p>
                    </div>
                    <ul className='space-y-4'>
                        <li><a href="#">Your address</a></li>
                        <li><a href="#">Your address</a></li>
                        <li><a href="#">Your address</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer