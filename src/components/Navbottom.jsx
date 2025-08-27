import { useState } from "react";
import Hamburger from "hamburger-react";
import { FaRegCalendarAlt } from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Navbottom = () => {
  const links = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/claims", label: "Insurance Claims" },
    { to: "/resources", label: "Resources" },
    { to: "/blog", label: "Blog" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  const [isOpen, setOpen] = useState(false);
  return (
    <div className="w-full  sticky top-0 z-50">
  <section className="max-w-screen-xl  md:container mx-auto bg-yellow-500 font-quicksand md:p-4 p-2 flex justify-between items-center z-50">
    
    {/* Desktop Links */}
    <div className="hidden md:flex">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `${
              isActive
                ? "text-white font-semibold"
                : "text-black hover:text-white"
            } navlink-group transition-all duration-500 ms-6 font-montserrat`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </div>

    {/* Mobile Hamburger */}
    <div className="md:hidden">
      <Hamburger toggled={isOpen} toggle={setOpen} />
    </div>

   <NavLink to="/appointment" className='hover:scale-110 transition-all duration-300 hover:text-white'><FaRegCalendarAlt size={36}/></NavLink>

    {/* Mobile Menu */}
    {isOpen && (
      <div className="absolute top-full left-0 w-full bg-blue-800 flex flex-col items-start transition-all duration-500 p-4 md:hidden z-50">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
            `${
              isActive
                ? "text-white font-semibold"
                : "text-black hover:text-white"
            } navlink-group transition-all duration-500 mt-6`
            }
            onClick={() => setOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    )}
  </section>
</div>
  )
}

export default Navbottom