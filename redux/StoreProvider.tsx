"use client";

import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';


interface StoreProviderProps {
    children: React.ReactNode
}

//create a store provider component
//make this a client component
//takes any content stored within the tags and give them access to the redux store
export default function StoreProvider({children}: StoreProviderProps) {
    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
}

