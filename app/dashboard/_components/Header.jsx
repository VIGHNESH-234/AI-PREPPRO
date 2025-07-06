"use client"
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

function Header() {
   const path=usePathname();
   useEffect(()=>{
    console.log(path)

   },[])
  return (
    <div className='flex p-5 items-center justify-between bg-secondary shadow-md'>
         <Image src={'/logo.svg'} width={160} height={100} alt='logo'/>
         <ul className='flex gap-10'>
            <li className={`hover:text-primary hover:font-bold transition cursor-pointer  ${path== '/dashboard' && 'text-primary font-bold'}`}>Dashboard</li>
            <li className={`hover:text-primary hover:font-bold transition cursor-pointer  ${path== '/dashboard/Questions' && 'text-primary font-bold'}`}>Questions</li>
            <li className={`hover:text-primary hover:font-bold transition cursor-pointer  ${path== '/dashboard/Upgrades' && 'text-primary font-bold'}`}>Upgrade</li>
            <li className={`hover:text-primary hover:font-bold transition cursor-pointer  ${path== '/dashboard/How' && 'text-primary font-bold'}`}>How it Works?</li>
           
         </ul>
         <UserButton/>
    </div>
  )
}

export default Header