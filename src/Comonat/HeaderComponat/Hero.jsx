import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';


const Hero = () => {

    const h1ref = useRef(null);
    const h1ref2 = useRef(null);
    const h1ref3 = useRef(null);
    const h1ref4 = useRef(null);

    useGSAP(() => {

        // First two heading animation (same as yours)
        const tl1 = gsap.timeline();

        tl1.from(h1ref.current, {
            y: 60,
            duration: 0.7,
            opacity: 0,
            delay: 0.3,
        }, "gk")

        tl1.from(h1ref2.current, {
            y: 30,
            duration: 0.7,
            opacity: 0,
            delay: 0.3,
        }, "gk")


       
        gsap.set(h1ref4.current, { y: 30, opacity: 0 });

     
        const tl2 = gsap.timeline({
            repeat: -1,
            delay:0.5
        });

        tl2
         
            .from(h1ref3.current, {
                y: 30,
                opacity: 0,
                duration:1
            })
            // stay 2s then go up
            .to(h1ref3.current, {
                y: -150,
                opacity: 1,
                duration:1,
                delay:0.5
            })
            // reset position
            .set(h1ref3.current, {
                y: 100,
                opacity:0
            })
     
            .to(h1ref4.current, {
                y: 0,
                opacity: 1,
                duration:1
            })
  
            .to(h1ref4.current, {
                y: -200,
                opacity: 1,
                duration: 1,
                delay:0.5
            })

            .set(h1ref4.current, {
                y: 30
            });

    });


    return (
        <div className=''>
            <div className='justify-center md:pt-90 lg:pb-10 pt-70 flex flex-col lg:justify-end h-[80vh] w-10/12 lg:w-11/12 mx-auto font-bold text-[#F7F2F2] '>

                <div className='lg:text-[8vw] lg:leading-[7vw]  leading-[13vw] text-[14vw] overflow-hidden'>
                    <h1 ref={h1ref} ><span className='text-[#98FF98]'>FRONTEND</span> CREATIV</h1> 
                </div> 
 
                <div className='lg:text-[8vw] lg:leading-[7vw] leading-[13vw]    text-[14vw]  overflow-hidden'>
                    <h1 ref={h1ref2}>DESIGNER & <span className='text-[#98FF98]'>EXPERT</span></h1> 
                </div> 
 
                <div className='lg:text-[8vw] lg:leading-[7vw] leading-[13vw]   text-[14vw]   pt-1 lg:h-30  overflow-hidden relative'>

                    <h1 ref={h1ref3}>ANIMATED <span className='text-[#98FF98]'>WEBSITE</span></h1>

                    <h1
                        ref={h1ref4}
                        className='absolute top-0 left-0 w-full'
                    >
                        NEXT.JS <span className='text-[#98FF98]'>DEVELOPER</span>
                    </h1>

                </div>

            </div>
              
             
            
        </div>
    );
};

export default Hero;