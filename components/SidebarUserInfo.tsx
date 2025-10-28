"use client"

import Image from 'next/image';
import React from 'react';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useDispatch, useSelector } from 'react-redux';
import { signOutUser } from '@/redux/slices/userSlice';
import { AppDispatch, RootState } from '@/redux/store';
import { closeLoginModal, closeSignUpModal } from '@/redux/slices/modalSlice';

const SidebarUserInfo = () => {


    const dispatch: AppDispatch = useDispatch()
    const user = useSelector((state: RootState) => state.user)

    async function handleSignOut() {
        await signOut(auth)

        dispatch(signOutUser())

        dispatch(closeSignUpModal())
        dispatch(closeLoginModal())
    }

    return (
        <>
            <div className='absolute bottom-6 flex items-center space-x-2 xl:p-3 xl:pe-6 hover:bg-gray-500 hover:bg-opacity-10 rounded-full transition cursor-pointer w-fit xl:w-[240px] justify-start'
            
            onClick={() => handleSignOut()}>
                                <Image 
                                src={'/assets/profile-pic.png'}
                                width={36}
                                height={36}
                                alt="Profile Picture"
                                className='w-9 h-9'/>
            
                                <div className='hidden xl:flex flex-col text-sm max-w-40'>
                                    <span className='whitespace-nowrap text-ellipsis overflow font-bold'>{user.name}</span>
                                    <span className='whitespace-nowrap text-ellipsis overflow text-gray-500'>@{user.username}</span>
                                </div>
                            </div>
        </>
    );
}

export default SidebarUserInfo;
