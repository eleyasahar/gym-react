import React from 'react'

const Hero = () => {
  return (
    <header className='relative py-24 md:py-36 px-6 text-center max-w-4xl mx-auto  flex flex-col items-center'>
      <span className='text-green-600 font-bold uppercase tracking-widest text-sm mb-4 bg-green-600/10 px-4 py-1.5 rounded-full'>Shape Your Destiny </span>
    <h1 className='text-4xl md:text-7xl font-extrabold tracking-tight leading-none mb-6'>
      Transfer Your Body <br />
    <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-500 to bg-amber-400'>
    EVOLVE YOUR MIND
    </span>
        </h1>
        <p className='text-slate-300 text-lg md:text-xl mb-10 max-w-2xl'>
          premium fitness equipment, elite professional caocing and a driven community setup to help you crush your limits.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 w-full sm:w-auto'>
          <a href="#book" className='bg-green-400 hover:bg-green-600 font-bold px-8 py-4 roundedn-xl text-center shadow-lg shadow-green-500/20 transition-all'>
          Get Started Free
          </a>
           <a href="#book" className='bg-yellow-400 hover:bg-yellow-600 font-bold px-8 py-4 roundedn-xl text-center shadow-lg shadow-yellow-500/20 transition-all'>
         View Pricing
          </a>
      
        </div>
    </header> 
  ) 
  }

export default Hero