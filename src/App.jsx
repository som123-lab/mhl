import { Routes, Route } from 'react-router-dom'
import { Shell } from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Education from './pages/Education'
import Credentials from './pages/Credentials'
import Corporate from './pages/Corporate'
import Community from './pages/Community'
import Contact from './pages/Contact'
function NotFound(){return <div className="container not-found"><p className="eyebrow">404 · Page not found</p><h1>This page isn’t here.</h1><a href="/" className="button">Return home</a></div>}
export default function App(){return <Shell><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/education" element={<Education/>}/><Route path="/credentials" element={<Credentials/>}/><Route path="/corporate" element={<Corporate/>}/><Route path="/community" element={<Community/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Shell>}
