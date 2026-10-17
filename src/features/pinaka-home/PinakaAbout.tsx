"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { playHeadshotSound } from "@/shared/lib/sound"

import AboutShimmer from "./AboutShimmer"

export default function PinakaAbout() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg,rgba(10,7,3,0) 0,rgba(10,7,3,0.65) clamp(80px,14vh,200px),rgba(10,7,3,0.78) calc(100% - clamp(120px,20vh,280px)),#060402 100%)",
        padding: "clamp(64px,9vw,148px) clamp(20px,6vw,120px)",
      }}
    >
      <div
        className="mx-auto grid-about"
        style={{ width: "min(100%,1380px)", display: "grid", gridTemplateColumns: "1fr", gap: "clamp(40px,6vw,100px)", alignItems: "start" }}
      >
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "'Cinzel',serif", letterSpacing: "0.35em", textTransform: "uppercase", fontSize: 18, color: "#d8a856", margin: "0 0 20px" }}>
            THE SCRIPTURE &amp; PHILOSOPHY
            <div style={{ width: 46, height: 1, background: "linear-gradient(90deg,#d8a856,transparent)" }} />
          </div>
          <h2 style={{ fontFamily: "'Cinzel',serif", fontWeight: 600, fontSize: "clamp(22px,6vw,34px)", whiteSpace: "nowrap", lineHeight: 1.15, color: "#efe6d8", margin: "0 0 28px" }}>
            ABOUT{" "}<span className="tdctf-shimmer-text" style={{ fontStyle: "italic" }}>TDCTF</span>
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", rowGap: 20, columnGap: "clamp(20px,3vw,40px)", margin: "0 0 36px" }}>
            {[{number:"8",label:"Domains of Battle"},{number:"2026",label:"Jakarta Edition"},{number:"SMKN8",label:"Host & Organiser"}].map((s,i)=>(
              <div key={i} style={{ display:"flex", flexDirection:"column", gap:8, paddingLeft:i===0?0:"clamp(16px,2vw,28px)", borderLeft:i===0?"none":"1px solid rgba(216,168,86,0.25)" }}>
                <span style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(22px,2.4vw,30px)", color:"#ffd282" }}>{s.number}</span>
                <span style={{ fontFamily:"'Cinzel',serif", fontSize:16, letterSpacing:"0.14em", textTransform:"uppercase", color:"#a89880", maxWidth:"12ch" }}>{s.label}</span>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:16, margin:"0 0 34px" }}>
            <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(17px,calc(16px + 0.2vw),19px)", lineHeight:1.7, color:"#a89880", margin:0, textAlign:"justify" }}>
              <em className="tdctf-em">TDCTF (Tradevis Capture The Flag)</em> is a premier cybersecurity challenge built for curious minds, problem solvers, and security enthusiasts. Inspired by precision and strategy of timeless tactical doctrines, TDCTF brings those principles into the digital realm.
            </p>
            <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(17px,calc(16px + 0.2vw),19px)", lineHeight:1.7, color:"#a89880", margin:0, textAlign:"justify" }}>
              Participants are challenged to uncover <em className="tdctf-em">vulnerabilities</em>, decode <em className="tdctf-em">hidden clues</em>, and solve security problems across eight domains of cybersecurity. Every challenge rewards observation, creativity, and strategic thinking.
            </p>
            <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(17px,calc(16px + 0.2vw),19px)", lineHeight:1.7, color:"#a89880", margin:0, textAlign:"justify" }}>
              Organised with honor by <em className="tdctf-em">Vocational High School 8, Jakarta (SMK Negeri 8 Jakarta)</em>, this battlefield stands as a proving ground for Indonesia&#39;s next-generation cyber defense champions.
            </p>
          </div>
          <Link
            href="/register"
            onClick={() => playHeadshotSound()}
            className="tdctf-cta-btn"
            style={{ display:"inline-flex", alignItems:"center", gap:12, padding:"15px 30px", fontFamily:"'Cinzel',serif", fontSize:18, letterSpacing:"0.14em", textTransform:"uppercase", color:"#1a1206", background:"linear-gradient(180deg,#e7c078,#c99a54)", borderRadius:8, transition:"transform 0.2s ease,box-shadow 0.2s ease", boxShadow:"0 8px 24px rgba(201,154,84,0.18)", textDecoration:"none" }}
          >
            REGISTER NOW
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" style={{width:16,height:16}}><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <div style={{ position:"relative", width:"100%", aspectRatio:"756/742", borderRadius:14, overflow:"hidden", WebkitMaskImage:"linear-gradient(to right,transparent,black 7%,black 93%,transparent),linear-gradient(to bottom,transparent,black 7%,black 93%,transparent)", WebkitMaskComposite:"source-in", maskImage:"linear-gradient(to right,transparent,black 7%,black 93%,transparent),linear-gradient(to bottom,transparent,black 7%,black 93%,transparent)", maskComposite:"intersect" }}>
            <Image src="/assets/about-scroll-art-DRIlhe4a.webp" alt="Ancient Glowing Scripture Scroll" fill style={{ objectFit:"cover", objectPosition:"top" }} priority />
            <AboutShimmer />
          </div>
        </motion.div>
      </div>
      <div className="mx-auto" style={{ display:"flex", alignItems:"center", justifyContent:"center", flexWrap:"wrap", width:"min(100%,1380px)", gap:"clamp(14px,1.8vw,22px)", marginTop:"clamp(40px,6vw,64px)", paddingTop:"clamp(22px,2.8vw,32px)", borderTop:"1px solid rgba(216,168,86,0.22)" }}>
        <Image src="/assets/smkn8logo.png" alt="SMKN 8 Jakarta" width={62} height={62} style={{ height:"clamp(50px,5.2vw,62px)", width:"auto", objectFit:"contain", filter:"drop-shadow(0 0 12px rgba(216,168,86,0.35))" }} />
        <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(16px,calc(15px + 0.19vw),18px)", lineHeight:1.7, color:"#a89880", margin:0, maxWidth:"min(90%,900px)", textAlign:"justify" }}>
          Organised by <strong style={{fontWeight:600,color:"#ffd282"}}>SMK Negeri 8 Jakarta (Vocational High School 8, Jakarta)</strong>. A school at the forefront of vocational technology education in South Jakarta, cultivating Indonesia&#39;s next generation of cybersecurity professionals.
        </p>
      </div>
      <style>{`
        .tdctf-shimmer-text{background:linear-gradient(90deg,#c99a54,#f4d791,#c99a54,#f4d791,#c99a54);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:tdctfShimmerText 6s linear infinite}
        .tdctf-em{font-style:normal;color:#ffd282}
        .tdctf-cta-btn:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(201,154,84,0.3)!important}
        .tdctf-cta-btn svg{transition:transform 0.2s ease}
        .tdctf-cta-btn:hover svg{transform:translateX(4px)}
        @keyframes tdctfShimmerText{0%{background-position:0% 0}100%{background-position:-220% 0}}
        @media(min-width:980px){.grid-about{grid-template-columns:minmax(0,0.75fr) minmax(0,1fr)!important;align-items:stretch!important}}
      `}</style>
    </section>
  )
}
