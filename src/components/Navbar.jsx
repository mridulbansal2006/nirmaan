import { NavLink } from "react-router-dom";
import '../stylings/Navbar.css'
import { IoFastFood } from "react-icons/io5";

export const Navbar = () => {
  return (
    <div id="outerbox">
      <nav id='navbar'> 

        <IoFastFood id='iconsize'/>
        <NavLink to="/home" id="hey">Home</NavLink>
        <NavLink to="/menu" id="heytwo">Menu</NavLink>
      </nav>
    </div>
  )
}


