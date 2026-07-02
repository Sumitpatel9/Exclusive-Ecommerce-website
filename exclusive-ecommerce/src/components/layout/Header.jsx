import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <nav className='flex justify-between items-center px-40 py-6 border-b'>
      <h1 className="text-3xl font-bold"><Link to='/'>Exclusive</Link></h1>
      <div className="flex gap-10">
        <Link to='/'>Home</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/about'>About</Link>
        <Link to='/register'>Sign Up</Link>
      </div>
       <input
        type="text"
        placeholder="What are you looking for?"
        className="bg-gray-100 px-4 py-2 rounded-md outline-none placeholder:text-sm"
      />
    </nav>
  )
}

export default Header
