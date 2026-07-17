import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Programs from './Components/Programs'
import Gallery from './Components/Gallery'
import Plans from './Components/Plans'


const App = () => {
  return (
    <div className='min-h-screen bg-slate-900 text-white font-sans antialiased selection:bg-orange-500 selection:text-white'>
    < Navbar/>
    < Hero/>
    <Programs/>
    <Gallery />
    <Plans />
    </div>
  )
}

export default App
