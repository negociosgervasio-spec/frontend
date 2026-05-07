import { useEffect } from 'react'

import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import About from './components/About'
import Benefits from './components/Benefits'
import Details from './components/Details'
import Testimonials from './components/Testimonials'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import RoundedBtn from './components/RoundedBtn'

import './App.css'

const AFFILIATE_LINK = 'https://s.shopee.com.br/3qJlUimu6a'

function App() {
  useEffect(() => {
    document.addEventListener("scroll", () => {
      const hero = document.querySelector("#hero");
      const btn = document.querySelector(".btn-rounded");

      const heroBottom = hero.getBoundingClientRect().bottom;

      if (heroBottom <= 0) {
        btn.classList.add("sticky");
      } else {
        btn.classList.remove("sticky");
      }
    });


    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated-text")
        }
      })
    })

    const ps = document.querySelectorAll('subheading')
    ps.forEach((el) => observer.observe(el))

    const titles = document.querySelectorAll("heading")
    titles.forEach((el) => observer.observe(el))

    const headings = document.querySelectorAll("h2")
    headings.forEach(el => observer.observe(el))

  },)

  return (
    <div className="app">
      <main className='container'>
        <Hero link={AFFILIATE_LINK} />
        <Intro />
        <About link={AFFILIATE_LINK} />
        <Benefits />
        <Details />
        <Testimonials />
        <CallToAction link={AFFILIATE_LINK} />
        <Footer />
      </main>
      <RoundedBtn link={AFFILIATE_LINK} />
    </div>
  )
}

export default App
