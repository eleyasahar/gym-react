import React, {useState} from 'react'

export default function Navbar(){
  const [isOpen, setIsOpen ]= useState(false);

  return (
    <nav className="sticky top-0 z-5  bg-slate-900/90 backdrop-blur-md
      border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className='hidden md:flex gap-8 font-medium'>
          <a href="#programs" className='hover:text-orange-500 transition-color'>Programs</a>
           <a href="#gallery" className='hover:text-orange-500 transition-color'>Gallery</a>
            <a href="#plans" className='hover:text-orange-500 transition-color'>Plans</a>
             <a href="#book" className='hover:text-orange-500 transition-color'>Book Free Trial </a>
        </div>
        <a href="#book" className='hidden md:inline-block bg-oragne-500 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-full transition-all tracking-wide'>
          Free Trial
        </a>
<button onClick={() => setIsOpen(!isOpen)} className='md:hidden text-2xl text-white focus:outline-none'>
  {isOpen ? '✕' : '☰'}
</button>
{isOpen &&(
  <div className='absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 flex flex-col p-6 space-y-4 font-semibold md:hidden'>
    <a href="#program" onClick={()=> setIsOpen(false)}>Programs</a>
    <a href="#gallery" onClick={()=> setIsOpen(false)}>Gallery</a>
    <a href="#plans" onClick={()=> setIsOpen(false)}>Plans</a>
    <a href="#book" onClick={()=> setIsOpen(false)} className='text-orange-500'>Book Session </a>
  </div>
)
}
    </nav>
    
  )
}


