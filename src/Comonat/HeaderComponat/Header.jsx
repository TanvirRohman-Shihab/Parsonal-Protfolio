import React from 'react';
import Navber from './Navber';
import mypic from "../../assets/mypic.jpeg"
import mypic2 from "../../assets/Everything_will_stay_exactly_the_202605180032.jpeg"
import mypic3 from "../../assets/_Maintain_the_face_from_the_202605172223.jpeg"
import Hero from './Hero';

const Header = () => {
    return (
        <>
        <div className=' lg:h-screen lg:bg-cover lg:bg-center h-screen bg-cover bg-center hidden md:block'
         style={{ backgroundImage: `url(${mypic3})` }}>  

             <Navber></Navber>
              <Hero></Hero>
        </div>

         <div className=' h-screen bg-cover bg-center md:hidden'
              style={{ backgroundImage: `url(${mypic2})` }}>
              <Navber></Navber>
              <Hero></Hero>
              
            </div>  
        </>
    );
};

export default Header;