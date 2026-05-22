"use client"

import React from 'react'
import LogoImage from "@/assets/Logo.svg"
import Image from 'next/image'
import Link from 'next/link'
import { Button } from "@/components/ui/button"

const Nav = () => {
  return (
    <nav>
        <div className="flex h-16 items-center justify-between px-4 border-b-2 border-r-2 border-l-2 rounded-b-3xl">
          <div className="flex items-center gap-2">
            <Link href="/">
              <Image src={LogoImage} alt="Logo" width={64} height={32} />
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/write">
              <Button variant="outline">Create Post</Button>
            </Link>
          </div>
        </div>
      </nav>
  )
}

export default Nav