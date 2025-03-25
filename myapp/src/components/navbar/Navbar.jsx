import React from 'react'
import { Link } from "react-router-dom";
import logo from '../../assets/logo.png'



const Navbar = () => {
  return (
    <div className='nav-bar'>

      <img src={logo} alt='' />


      <ul className='navbar-1'>
        <Link to="/"><li>Home</li></Link>
        <Link to="/about"><li>About</li></Link>
        <Link to="/courses"><li>Courses</li></Link>
        <Link to="/gallery"><li>Gallery</li></Link>
        <Link to="/blogs"><li>Blogs</li></Link>
        <Link to="/career"><li>Career</li></Link>
        <Link to="/contact"><li>Contact</li></Link>

      </ul>
      {/* <button>Click here </button> */}
    </div>



  );
};

export default Navbar;