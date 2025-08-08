import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router';
import Home from './components/Home.jsx';
import About from './components/About';
import Contact from './components/Contact';

const App = () => (
    <BrowserRouter>
        <div>
            <nav>
                <ul>
                    <li><NavLink to="/" className="navlink">Головна</NavLink></li>
                    <li><NavLink to="/about" className="navlink">Про нас</NavLink></li>
                    <li><NavLink to="/contact" className="navlink">Контакти</NavLink></li>
                </ul>
            </nav>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </div>
    </BrowserRouter>
);

export default App
