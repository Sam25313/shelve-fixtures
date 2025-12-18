import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx'
import HeroSection from './components/Hero.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <Header />
    <HeroSection />
   </>
  )
}

export default App
