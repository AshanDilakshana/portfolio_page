import React from 'react'
import { motion } from 'framer-motion'

export default function BackgroundFX() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-slate-50 dark:bg-[#0b0b12]">
      {/* Primary Brand Blob */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.5 }}
        className="absolute -top-32 -left-24 w-[600px] h-[600px] rounded-full blur-[100px]"
        style={{ background: 'radial-gradient(closest-side, rgba(124,58,237,0.4), transparent)' }}
      />
      {/* Secondary Accent Blob (Cyan/Teal) */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: -20, opacity: 0.2 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut" }}
        className="absolute bottom-10 -right-20 w-[500px] h-[500px] rounded-full blur-[100px]"
        style={{ background: 'radial-gradient(closest-side, rgba(14,165,233,0.3), transparent)' }}
      />
      {/* Very Subtle dot grid */}
      <div className="absolute inset-0 bg-dot pointer-events-none opacity-40 dark:opacity-60" />
    </div>
  )
}
