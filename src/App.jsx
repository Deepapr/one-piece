import './App.css'
import Home from './Home.jsx';
import Navbar from "./layouts/Navbar.jsx";
import CustomCursor from './CustomCurser.jsx';
import { Routes, Route, useLocation } from "react-router-dom";
import Luffy from "./pages/Luffy";
import Chopper from './pages/Chopper.jsx';
import useScrollReveal from "./hooks/useScrollReveal";

function App() {
  const location = useLocation();

  useScrollReveal(location.pathname);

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
