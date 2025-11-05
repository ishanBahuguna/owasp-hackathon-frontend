"use client"

import Image from "next/image"
import hamburger from "@/assets/hamburger.svg"
import leftArrow from "@/assets/circle-arrow-left.svg"
import { motion } from "motion/react"
import { useState } from "react"

export default function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed top-6 left-6 z-50 bg-white shadow-md rounded-full p-2"
        whileTap={{ scale: 0.9 }}
      >
        <Image
          src={open ? leftArrow : hamburger}
          width={32}
          height={32}
          alt="toggle-button"
        />
      </motion.button>

      {/* sidebar */}
      <motion.aside
        animate={{ x: open ? 0 : -260 }}
        transition={{ duration: 0.45 }}
        className="fixed top-0 left-0 h-full w-[260px] bg-slate-800 text-white shadow-xl p-6 z-40"
      >
        <h2 className="text-xl font-semibold mb-6">Menu</h2>

        <div className="flex flex-col gap-4">
          <button className="text-left hover:text-gray-300">Dashboard</button>
          <button className="text-left hover:text-gray-300">Projects</button>
          <button className="text-left hover:text-gray-300">Settings</button>
          <button className="text-left hover:text-gray-300">Logout</button>
        </div>
      </motion.aside>
    </>
  )
}
