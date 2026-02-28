import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { Link } from 'react-router';
import GameCard from '../../Components/GameCard/GameCard';
import useApps from '../../Hooks/useApps';

const Home = () => {
    const {Apps, loading, error} = useApps()
   
    
    const featuredProducts =Apps.slice(0, 8)
    
    return (
        <div>
            <Banner></Banner>
            <div className='flex justify-between mt-6 items-center'>
                <h1 className='text-2xl font-semibold'>Featured Products</h1>
                <Link className='btn btn-outline' to='/AllApps'> See all Apps</Link>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4 md:py-8 lg:py-12'>
                {
                featuredProducts.map(product =>(
                    <GameCard key={product.id} product={product}></GameCard>
                ))
            }
            </div>
        </div>
    );
};

export default Home;