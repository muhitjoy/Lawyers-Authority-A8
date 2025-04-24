import React from 'react';
import Banner from '../../components/Banner/Banner';
import Lawyears from '../Lawyears/Lawyears';
import { useLoaderData } from 'react-router';
import Reviews from '../Reviews/Reviews';

const Home = () => {
    const data = useLoaderData();
    console.log(data)
    return (
        <div>
            <Banner></Banner>
            <Lawyears data={data}></Lawyears>
            <Reviews></Reviews>
        </div>
    );
};

export default Home;