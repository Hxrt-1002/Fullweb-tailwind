import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <div className='min-h-screen flex flex-col bg-gray-50'>

        <Header />

        <main className='flex-grow container mx-auto px-4 py-12'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-800 mb-4'>สิ่งที่คุณจะได้เรียนรู้</h2>
            <p className='text-gray-600'>Workshop นี้ครอบคลุมเทคโนโลยีและแนวคิดสำคัญในการพัฒนาเว็บยุคใหม่</p>
          </div>
        </main>

        <Footer />

      </div>
    </>
  )
}

export default App