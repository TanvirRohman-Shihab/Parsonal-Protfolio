import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TbMenu, TbX } from "react-icons/tb";
import { useGSAP } from "@gsap/react";

const Navber = () => {
  const [open, setOpen] = useState(false);
  const bgRef = useRef(null);
  const h1ref = useRef();
  const iconref = useRef();

  // প্রাথমিক সাইজ সেট করা
  useEffect(() => {
    gsap.set(bgRef.current, {
      width: "50px",
      height: "50px",
      borderRadius: "50%"
    });
  }, []);

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  // ডেক্সটপ হোভার হ্যান্ডেলার (মোবাইলে টাচ ইভেন্ট এড়াতে window.innerWidth চেক করা হয়েছে)
  const handleEnter = () => {
    if (window.innerWidth >= 768) {
      setOpen(true);
    }
  };

  const handleLeave = () => {
    if (window.innerWidth >= 768) {
      setOpen(false);
    }
  };

  // 'open' স্টেটের উপর ভিত্তি করে ব্যাকগ্রাউন্ড অ্যানিমেশন
  useEffect(() => {
    gsap.killTweensOf(bgRef.current);

    if (open) {
      gsap.to(bgRef.current, {
        width: "350px",
        height: "400px",
        borderRadius: "20px",
        duration: 0.4,
        ease: "power2.out"
      });
    } else {
      gsap.to(bgRef.current, {
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        duration: 0.4,
        ease: "power2.out"
      });
    }
  }, [open]);

  
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(h1ref.current, {
      y: 40,
      duration: 1.5,
      opacity: 0,
    }, "hk");
    tl.from(iconref.current, {
      y: -60,
      duration: 1.5,
      opacity: 0,
    }, "hk");
  });

  return (
    <div className="lg:pt-15 pt-7 lg:w-11/12 mx-auto w-10/12 text-white">
      <div className="flex items-center justify-between">

        <div className="overflow-hidden">
          <h2 ref={h1ref} className="text-2xl text-[#98FF98] md:text-4xl lg:text-4xl font-bold tracking-widest">
            Tanvir Rohman
          </h2>
        </div>

        <div
          ref={iconref}
          className="relative flex items-center justify-end"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
        
          <div
            ref={bgRef}
            className="bg-[#98FF98] absolute md:right-0.5 md:top-0 -right-0.5 -top-1 lg:top-1.5 lg:right-2 z-10 overflow-hidden shadow-lg"
          >
            
            {open && (
              <div className="p-8 w-[350px]">
                <h6 className="text-3xl text-black">MENU</h6>
                <ul className="pt-15 text-4xl lg:text-5xl  space-y-5 font-bold text-black">
                  <li className="hover:opacity-70 cursor-pointer">HOME</li>
                  <li className="hover:opacity-70 cursor-pointer">ABOUT</li>
                  <li className="hover:opacity-70 cursor-pointer">CONTACT</li>
                  <li className="hover:opacity-70 cursor-pointer">PROJECT</li>
                </ul>
              </div>
            )}
          </div>

          {/* Icon - ক্লিকের জন্য */}
          <div onClick={toggleMenu} className="z-20 cursor-pointer p-2">
            {open ? (
              <TbX className="text-3xl md:text-4xl lg:text-5xl text-black" />
            ) : (
              <TbMenu className="text-3xl md:text-4xl lg:text-5xl text-black" />
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navber;