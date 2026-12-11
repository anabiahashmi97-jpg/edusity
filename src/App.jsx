import React from 'react'
import { Element } from 'react-scroll'
import Navbar from './Components/Navbar/navbar'
import Hero from './Components/HeroSection/hero'
import Programs from './Components/Programs/programs'
import Title from './Components/Title/title'
import About from './Components/About/About'
import Campus from './Components/Campus/campus'
import Testimonials from './Components/Testimonials/testimonials'
import Contact from './Components/Contact/contact'
import Footer from './Components/Footer/footer'


const App = () => {
  return (
    <div>
      <Navbar />
      <Element name="home">
        <Hero />
      </Element>
      <div className="container">
        <Element name="program">
          <Title subtitle="Our Programs" title="What We Offer" />
          <Programs />
        </Element>
        <Element name="about">
          <About />
        </Element>
        <Element name="campus">
          <Title subtitle="Gallery" title="Campus Photos" />
          <Campus />
        </Element>
        <Element name="testimonials">
          <Title subtitle="TESTIMONIALS" title="What Student Says" />
          <Testimonials />
        </Element>
        <Element name="contact">
          <Title subtitle="Contact Us" title="Get in Touch" />
          <Contact />
        </Element>
        <Footer/>
      </div>

    </div>
  )
}

export default App