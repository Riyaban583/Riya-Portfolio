import React, { useState, useRef, useEffect } from 'react'
import './Navbar.css'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {

  const [menu, setMenu] = useState("home")
  const [sticky, setSticky] = useState(false)

  const menuRef = useRef()

  const openMenu = () => {
    menuRef.current.style.right = "0"
  }

  const closeMenu = () => {
    menuRef.current.style.right = "-100%"
  }

  // Navbar Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setSticky(true)
      } else {
        setSticky(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={sticky ? 'navbar navbar-sticky' : 'navbar'}>

      <img
        src={menu_open}
        onClick={openMenu}
        alt=""
        className='nav-mob-open'
      />

      <div className="logo-text">
        Riya Bansal
      </div>

      <ul ref={menuRef} className="nav-menu">

        <img
          src={menu_close}
          onClick={closeMenu}
          alt=""
          className="nav-mob-close"
        />

        <li className={menu === "home" ? "active" : ""}>
          <a href="#home" onClick={() => {
            setMenu("home")
            closeMenu()
          }}>
            Home
          </a>
        </li>

        <li className={menu === "about" ? "active" : ""}>
          <a href="#about" onClick={() => {
            setMenu("about")
            closeMenu()
          }}>
            About Me
          </a>
        </li>

        <li className={menu === "experiences" ? "active" : ""}>
          <a href="#experiences" onClick={() => {
            setMenu("experiences")
            closeMenu()
          }}>
            Experiences
          </a>
        </li>

        <li className={menu === "achievements" ? "active" : ""}>
          <a href="#achievements" onClick={() => {
            setMenu("achievements")
            closeMenu()
          }}>
            Achievements
          </a>
        </li>

        <li className={menu === "work" ? "active" : ""}>
          <a href="#work" onClick={() => {
            setMenu("work")
            closeMenu()
          }}>
            Portfolio
          </a>
        </li>

        <li className={menu === "contact" ? "active" : ""}>
          <a href="#contact" onClick={() => {
            setMenu("contact")
            closeMenu()
          }}>
            Contact
          </a>
        </li>

      </ul>

      <div className="nav-connect">
        <a href="#contact">
          Contact Me
        </a>
      </div>

    </div>
  )
}

export default Navbar