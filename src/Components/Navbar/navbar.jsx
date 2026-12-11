import React from 'react'
import './navbar.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-scroll'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleScroll = () => {
    const navbar = document.querySelector('nav');
    if (!navbar) return;

    if (window.scrollY > 50) {
      navbar.classList.add('dark-nav');
    } else {
      navbar.classList.remove('dark-nav');
    }
  };

  React.useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="container">
        <img src={logo} alt="Edusity" className="logo" />
        <button
          type="button"
          className={`nav-toggle${menuOpen ? ' nav-toggle-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul id="nav-menu" className={`nav-menu${menuOpen ? ' nav-menu-open' : ''}`}>
            <li><Link to="home" smooth={true} duration={500} onClick={closeMenu}>Home</Link></li>
            <li><Link to="program" smooth={true} duration={500} offset={-160} onClick={closeMenu}>Program</Link></li>
            <li><Link to="about" smooth={true} duration={500} offset={-150} onClick={closeMenu}>About us</Link></li>
            <li><Link to="campus" smooth={true} duration={500} offset={-120} onClick={closeMenu}>Campus</Link></li>
            <li><Link to="testimonials" smooth={true} duration={500} offset={-100} onClick={closeMenu}>Testimonials</Link></li>
            <li><Link to="contact" smooth={true} duration={500} offset={-120} className="btn" onClick={closeMenu}>Contact Us</Link></li>
        </ul>

    </nav>
  )
}

export default Navbar