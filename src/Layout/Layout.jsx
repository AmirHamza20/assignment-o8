import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer/Footer';
import Navbar from '../Components/Header/Navbar';

const Layout = () => {
    return (
        <div className='max-w-[1250px] m-auto'>
            <Navbar></Navbar>
            <div className='max-w-screen-xl w-full px-4 md:px-8 lg:px-12 flex-1'> 
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Layout;