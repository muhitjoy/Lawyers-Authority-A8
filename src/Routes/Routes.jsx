import React from 'react';

import {
    createBrowserRouter,
  } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import MyBookings from '../pages/MyBookings/MyBookings';
import Blogs from '../pages/Blogs/Blogs';
import ContactUs from '../pages/ContactUs/ContactUs';
import LawyerDetails from '../pages/LawyerDetails/LawyerDetails';
import AppointList from '../pages/AppointList/AppointList';
  
  export const router = createBrowserRouter([
    {
      path: "/",
      Component: Root,
      errorElement: <ErrorPage></ErrorPage>,
      children: [
            {
                index: true,
                loader: ()=> fetch('/blogs.json'),
                path: '/',
                Component: Home
            },
            {
              path: '/my-bookings',
              Component: MyBookings
            },
            {
              path: '/blogs',
              Component: Blogs
            },
            {
              path: '/contact-us',
              Component: ContactUs
            },
            {
              path: '/appointList',
              loader: ()=> fetch('/blogs.json'),
              Component: AppointList
            },
            {
              path: '/lawyerDetails/:id',
              loader: ()=> fetch('/blogs.json'),
              Component: LawyerDetails
            }
      ]
    },
  ]);