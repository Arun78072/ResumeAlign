import { useState } from "react"
import Link from 'next/link'
export default function Header() {
  const [menuBox , setMenuBox] = useState(false)

  return (
    <header className="fixed top-0 w-full h-[76px] border-b bg-white">
    {/* Mobile menu */}
    <div id="navMenu" style={{display:menuBox=== true ? 'block' : 'block'}} className={`fixed h-full bg-white border ring-gray-800 shadow-xl w-full text-xl sm:w-1/2 sm:text-2xl z-40 transform transition-transform duration-300 ${menuBox ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex flex-col w-full">
          {/* Logo */}
          <div className="flex items-center justify-between font-medium p-8 border-b">
            <Link className="flex items-center gap-2" href="/">
              <svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 36 37" fill="none" >
                <circle cx="18" cy="18.5" r="18" fill="url(#paint0_linear_2_18)"/>
              </svg>
              <div>
                Blog
              </div>
            </Link>
            <div id="closeBtn" className="" onClick={()=>setMenuBox(false)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 cursor-pointer	">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>                  
            </div>
          </div>
          {/* Links */}
          <div className="flex flex-col gap-1">
            <Link  className="p-8 border-b" href="/">Categories</Link>
            <Link  className="p-8 border-b" href="/">Membership</Link>
            <Link  className="p-8 border-b" href="/">Resources</Link>
          </div>
          {/* Subscribe button */}
          <div className="p-8">
            <button className="text-lg font-medium border rounded-3xl text-white bg-black py-2.5 px-3.5">
              Subscribe
            </button>
          </div>
      </div>
    </div> 
    {/* Navigation */}
    <nav className="max-w-screen-lg h-full p-2.5 flex justify-between items-center mx-auto">
      {/* Logo */}
        <Link className="flex items-center gap-2" href="/">
          <svg xmlns="http://www.w3.org/2000/svg" width="37" height="37" viewBox="0 0 36 37" fill="none">
            <circle cx="18" cy="18.5" r="18" fill="url(#paint0_linear_2_18)"/>
            <defs>
              <linearGradient id="paint0_linear_2_18" x1="2.69877e-07" y1="13" x2="31" y2="31.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF2B2B"/>
                <stop offset="1" stopColor="#1A92AC"/>
              </linearGradient>
            </defs>
          </svg>
          <div className="text-lg font-medium">
            Blog
          </div>
        </Link>
      {/* Links */}
        <div className="flex-1 flex justify-center items-center gap-2.5 hidden text-base lg:flex">
          <Link className="hover:text-gray-600 duration-200" href="/">Categories</Link>
          <Link className="hover:text-gray-600 duration-200" href="/">Membership</Link>
          <Link className="hover:text-gray-600 duration-200" href="/">Resources</Link>
        </div>
      {/* Subscribe button */}    
          <button className="text-base font-medium border rounded-3xl text-white bg-black py-2.5 px-3.5 hidden lg:flex hover:bg-gray-800">
            Subscribe
          </button>
      {/* Mobile nav button */}
        <div id="navBtn" className="lg:hidden cursor-pointer" onClick={()=>{setMenuBox(!menuBox)}}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
            </svg>                       
        </div>
    </nav>
  </header>
  )
}
