import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, Route, Routes } from 'react-router';
import Footer from '../../components/Footer/Footer';
import { ToastContainer } from 'react-toastify';
import { useNavigation } from 'react-router';

const Root = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state  === "loading";
    return (    
        <div>         
            <div>
                {
                  isLoading && (<div className="fixed inset-0 z-50 bg-white/60 flex justify-center items-center">
                  <span className="loading loading-spinner loading-xl"></span>
            </div> )}
            </div>
        <div className='w-11/12 mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <ToastContainer />   
         </div>
        <Footer></Footer>
        </div> 
    );
};

export default Root;