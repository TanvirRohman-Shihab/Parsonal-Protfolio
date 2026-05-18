import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Page = () => {

    const containerRef = useRef(null);
    const h1ref1 = useRef(null);
    const h1ref2 = useRef(null);

    useGSAP(() => {
  if (window.innerWidth < 768) {
  
    gsap.set(h1ref2.current, {
      x: -350
    });
  } else {
  
    gsap.set(h1ref2.current, {
      x: -620
    });
  }

    
        gsap.to(h1ref1.current, {
            x: -700,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
             
                scrub: 2,
                markers:true
               
            }
        });

      
        gsap.to(h1ref2.current, {
            x:450,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80% ",
                
                scrub: 2,
                markers:true,
            }
        });

    }, []);

    return (
        <div ref={containerRef} className="h-screen bg-[#1C1C1C] text-white overflow-hidden rounded-tl-4xl rounded-tr-4xl ">

            <div className="w-full pt-20 font-bold">

             
                <div className="text-[15vw] whitespace-nowrap leading-[13vw]">
                    <h1 ref={h1ref1}>
                        Crafting Modern Web Experiences
                    </h1>
                </div>

              
                <div className="text-[15vw] whitespace-nowrap leading-[13vw] ">
                    <h1 ref={h1ref2}>
                        High-Impact Frontend Development
                    </h1>
                </div>

            </div>

        </div>
    );
};

export default Page;