import './App.css'
import Home from './Home.jsx';
import Navbar from './layouts/navbar.jsx';
import CustomCursor from './CustomCurser.jsx';
import { Routes, Route } from "react-router-dom";
import Luffy from "./pages/Luffy";
import Chopper from './pages/Chopper.jsx';
import ScrollReveal from 'scrollreveal';
import { useEffect } from 'react';

function App() {
   useEffect(()=>{
       const sr = ScrollReveal({
          duration: 2000,
          distance: "100px",
          delay: 400,
          reset: false,
        });

        sr.reveal();
    });

  return (
   
    <>
    <CustomCursor />
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/luffy" element={<Luffy />} />
        <Route path="/chopper" element={<Chopper />} />
      </Routes>
    </>
  )
}

export default App
