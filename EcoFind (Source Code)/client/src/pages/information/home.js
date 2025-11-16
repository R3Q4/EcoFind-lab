import React from 'react'
import Navbar from "../../components/Navbar"
import Homepage from './homepage'

// Home - combines different components
const Home = () => {
    return(
        <div className='min-h-screen'>
            <Navbar/>
            <Homepage/>
        </div>
    )
} 
export default Home
