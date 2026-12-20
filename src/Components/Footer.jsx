import React from 'react'
import { FaGithub, FaLinkedin, FaRegCopyright } from 'react-icons/fa'
import { FaSquareUpwork } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='flex flex-wrap justify-center text-center md:justify-between items-center px-4 lg:px-16 min-h-[20vh] w-full'>
      <div className='flex justify-center items-center gap-2 text-gray-400 text-sm'>
        <FaRegCopyright />
        2026 Syed Yaamin. Build with Passion and Code.
      </div>
      <div className='flex justify-center items-center gap-3'>
        <Link to={"https://www.linkedin.com/in/syedyaamin/"} className='text-[var(--font-color)] text-2xl p-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] cursor-pointer'><FaLinkedin /></Link>
        <Link to={"https://github.com/SyedYaamin1604"} className='text-[var(--font-color)] text-2xl p-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] cursor-pointer'><FaGithub /></Link>
        <span className='text-[var(--font-color)] text-2xl p-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] cursor-pointer'><FaSquareUpwork /></span>
      </div>
    </div>
  )
}

export default Footer