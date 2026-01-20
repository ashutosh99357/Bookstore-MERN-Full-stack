import React from 'react'
import banner from '../../public/Banner.jpg';

function Banner() {
    return (
        <>
            <div className="max-w-screen-2xl conatiner max-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
                <div className='w-full order-2 md:order-1 md-w-50% mt-12 md:mt-30'>
                    <div className='space-y-12'>
                        <h1 className='text-4xl font bold'>Hello, Welcome here to learn something <span className='text-pink-500'>new everyday!!!</span></h1>
                        <p className='text-xl'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio quibusdam fugit, veritatis, adipisci a velit labore assumenda distinctio quo obcaecati vel provident! Aliquid ipsa tempora facilis labore unde sit adipisci.
                        </p>
                        <label className="input validator">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input type="email" placeholder="mail@site.com" required />
                        </label>
                        <div className="validator-hint hidden">Enter valid email address</div>
                    </div>
                    <div> <button className="btn btn-secondary">Get Started</button></div>
                </div>
                
                <div className='w-full order-1 md-w-50%'>
                    <img src={banner}  className='mt-12 md:mt-30 ml-20 w-130 h-100' alt="" />
                </div>
            </div>
        </>
    )
}

export default Banner
