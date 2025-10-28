import { EllipsisHorizontalCircleIcon, EllipsisHorizontalIcon, MagnifyingGlassCircleIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import React from 'react';

const Widgets = () => {
    return (
        <div className='p-3 hidden lg:flex flex-col space-y-4 w-[440px] ps-10'>
            <div className='flex bg-[#EFF3F4] text-[#89959D] h-[44px] items-center space-x-3 rounded-full pl-5'>
                <MagnifyingGlassCircleIcon className='w-[20px] h-[20px]'/>
                
                <input className='bg-transparent outline-none' type="text" placeholder='Search Busy Bee' />
            </div>

            <div className='bg-[#EFF3F4] rounded-xl p-3'>
                <h1 className='text-xl font-bold mb-2'>
                    What's Happening?
                </h1>

                <div className='flex flex-col py-3'>
                    <div className='flex justify-between text-[#536471] text-[13px]'>
                        <span>Trending In Australia</span>
                        <EllipsisHorizontalIcon className='w-[20px]'/>
                    </div>

                    <span className='font-bold text-md'>#Hornets and Spiders team up to declare war against humans</span>

                    <span className='text-[#536471] text-xs'>240K Bumbles</span>
                </div>
                <div className='flex flex-col py-3'>
                    <div className='flex justify-between text-[#536471] text-[13px]'>
                        <span>Trending In USA</span>
                        <EllipsisHorizontalIcon className='w-[20px]'/>
                    </div>

                    <span className='font-bold text-md'>#Do you NEED two arms to become the UFC World Heavyweight Champion?</span>

                    <span className='text-[#536471] text-xs'>1M Bumbles</span>
                </div>
                <div className='flex flex-col py-3'>
                    <div className='flex justify-between text-[#536471] text-[13px]'>
                        <span>Trending In Thailand</span>
                        <EllipsisHorizontalIcon className='w-[20px]'/>
                    </div>

                    <span className='font-bold text-md'>#Muay Thai gains popularity!</span>

                    <span className='text-[#536471] text-xs'>139K Bumbles</span>
                </div>
                <div className='flex flex-col py-3'>
                    <div className='flex justify-between text-[#536471] text-[13px]'>
                        <span>Trending In USA</span>
                        <EllipsisHorizontalIcon className='w-[20px]'/>
                    </div>

                    <span className='font-bold text-md'>#Bitcoin skyrockets! Will you join in this time?</span>

                    <span className='text-[#536471] text-xs'>852K Bumbles</span>
                </div>

            </div>
                <div className='bg-[#EFF3F4] rounded-xl p-3'>
                    <h1 className='text-xl font-bold mb-2'>
                        Who to Follow
                    </h1>

                    <div className='flex justify-between items-center py-3'>
                        <div className=' flex space-x-3 items-center'>
                            <Image className='w-14 h-14 rounded-full' src={'/assets/Me at graduation.png'} width={56} height={56} alt="Profile Picture Of Iman Musa"/>

                            <div className='flex flex-col text-sm'>
                                <span className='font-bold'>Roberto Vega</span>
                                <span>@robvega</span>
                            </div>

                            <button className='bg-[#0F1419] text-white w-[72px] h-[40px] rounded-full text-sm'>
                                Follow
                            </button>
                        </div>
                    </div>
                    <div className='flex justify-between items-center py-3'>
                        <div className='flex space-x-3 items-center'>
                            <Image className='w-14 h-14 rounded-full' src={'/assets/iman.jpg'} width={56} height={56} alt="Profile Picture Of Iman Musa"/>

                            <div className='flex flex-col text-sm'>
                                <span className='font-bold'>Iman Musa</span>
                                <span>@imanmusacodes</span>
                            </div>

                            <button className='bg-[#0F1419] text-white w-[72px] h-[40px] rounded-full text-sm'>
                                Follow
                            </button>
                        </div>
                    </div>
                    <div className='flex justify-between items-center py-3'>
                        <div className='flex space-x-3 items-center'>
                            <Image className='w-14 h-14 rounded-full' src={'/assets/elon.jpg'} width={56} height={56} alt="Profile Picture Of Iman Musa"/>

                            <div className='flex flex-col text-sm'>
                                <span className='font-bold'>Elon Musk</span>
                                <span>@elonmusk</span>
                            </div>

                            <button className='bg-[#0F1419] text-white w-[72px] h-[40px] rounded-full text-sm'>
                                Follow
                            </button>
                        </div>
                    </div>
                </div>
        </div>
    );
}

export default Widgets;
