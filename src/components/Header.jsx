import React from 'react'

const Header = () => {
    return (
        <>
            <header className='bg-gradient-to-r from-black to-red-700 text-white shadow-lg'>
                <div className='container mx-auto px-4 py-6'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-2'>
                            {/* icons */}
                            <h1 className='text-2xl font-bold'>
                                React Full Webapp
                            </h1>
                        </div>
                        <nav>
                            <ul className='flex space-x-6'>
                                <li>
                                    <a href="" className='hover:text-gray-400 transition-colors duration-200'>Home</a>
                                </li>
                                <li>
                                    <a href="" className='hover:text-gray-400 transition-colors duration-200'>About</a>
                                </li>
                                <li>
                                    <a href="" className='hover:text-gray-400 transition-colors duration-200'>Contact</a>
                                </li>
                                <li>
                                    <a href="" className='hover:text-gray-400 transition-colors duration-200'>Setting</a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header