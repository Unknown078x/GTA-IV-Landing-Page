import React, { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css'


const BASE = import.meta.env.BASE_URL;
function App() {

  let [content, setContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.7,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svgg").remove();
          setContent(true);
          this.kill();
        }
      },
    });
  },[]);


  useGSAP(()=>{
    if(!content) return;

    gsap.to("#main",{
      scale:1,
      rotate:0,
      ease:"Expo.easeInOut",
      delay:-1,
      duration:2,
    })

        gsap.to(".sky",{
      scale:1.2,
      rotate:0,
      ease:"Expo.easeInOut",
      delay:-.8,
      duration:2,
    })
        gsap.to(".bg",{
      scale:1.2,
      rotate:0,
      ease:"Expo.easeInOut",
      delay:-1,
      duration:2,
    })
           gsap.to(".girl",{
      scale:0.7,
      rotate:0,
      ease:"Expo.easeInOut",
      delay:-1,
      translateX:"-42.6%",
      duration:2,
    })

    const main = document.querySelector("#main")

    main?.addEventListener("mousemove",function(e){
      const xMove=(e.clientX/ window.innerWidth-0.5)*40;
      gsap.to(".images #textt", {
        x:`${xMove*0.4}%`,
      })
      gsap.to(".images .sky ", {
        x:`${xMove*0.2}%`,
      })
      gsap.to(".images .bg ", {
        x:`${xMove*0.3}%`,
      })
    })
  },[content])

  return (
    <>
      <div className="svgg">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
  className="masked-image"
  href={`${BASE}images/bg.png`}
  mask="url(#viMask)"
/>
        </svg>
      </div>
      {content && <div id='main'>
        <div className='landingg'>
          <div className="navv">
            <div className="logoo">
            <div className="lines">
              <div className="line l1"></div>
              <div className="line l2"></div>
              <div className="line l3"></div>
            </div>
          </div>
            <h3>Rockstar</h3>
          </div>
       
        
          <div className="images">
    <img className='img sky' src={`${BASE}images/sky.png`} alt="" />
            <img className='img bg' src={`${BASE}images/bg.png`} alt="" />
             <div id="textt">
          <h1 className='h1 h'>grand</h1>
          <h1 className='h2 h'>theft</h1>
          <h1 className='h3 h'>auto</h1>
        </div>
           <img className='girl' src={`${BASE}images/girlbg.png`} alt="" />
          </div>
          <div id="bottom">
            <div className="icn">
              <i className="ri-arrow-down-long-line"></i>
              <h3>Scroll Down</h3>
              </div>
              <img src={`${BASE}images/ps5.png`} alt="" />
          </div>
        </div>
        <div id="next">
          <div className="contain">
            <div className="left">
           <img src={`${BASE}images/imag.png`} alt="" />
          </div>
          <div className="right">
          <h1>THE NEXT CHAPTER BEGINS</h1>
          <h2>VI – THE GAME CHANGER</h2>
          <p>Grand Theft Auto VI is set to redefine the open-world experience like never before. From the neon-lit streets of Vice City to the sprawling highways that stretch beyond the horizon, every detail feels alive and immersive. The game promises a world where power, crime, and ambition collide, pushing players into a gripping story of survival, betrayal, and empire-building.</p>
          <button >Download now</button>
          </div>
          </div>
        </div>
        </div>}
    </>
  )
}

export default App