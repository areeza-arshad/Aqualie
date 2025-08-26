import React from 'react'
import Navbar from './Navbar';
import bottle1 from '/assets/images/bottle1.png'

const Aqualie = () => {
  return (
    <>
      <div className='lg:shadow-xl lg:mt-8 '>
        <Navbar/>
        <div className='flex items-center justify-center lg:text-8xl text-3xl uppercase font-nunito text-white lg:tracking-widest'>aqualie</div>
        <div className="flex flex-col md:flex-row px-4 md:px-16 justify-around">
          <div className="flex flex-col items-start md:py-20 py-5 max-w-lg gap-4">
            <div className='text-xl lg:text-5xl font-ubuntu leading-snug text-white lg:text-textColor'>Sip Pure-tasting Water <br /> as Nature Intended</div>
            <div className='lg:text-2xl text-sm font-ubuntu leading-snug text-white lg:text-textColor'>PureVis<sup className='lg:text-xs align-super'>TM</sup> tecnology neutralizes bacteria so you can <br /> worry less drink more</div>
            <button className='lg:text-sm text-xs font-bold font-ubuntu uppercase rounded-2xl lg:px-9 lg:py-2 px-4 py-1 text-textColor bg-gray-100'>shop now</button>
          </div>
          <div className="flex justify-center mt-8 md:mt-0">
            <img
              src={bottle1}
              alt="Bottle"
              className='h-72 w-auto md:h-[550px] md:w-[400px] object-contain -mt-20 lg:-mt-40'
            />
          </div>
          {/* <div className="flex items-start">
            <img src={bottle1} className='-mt-40 h-[550px] w-[400px]'/>
          </div> */}
        </div>
      </div>
    </>
  )
}

export default Aqualie
