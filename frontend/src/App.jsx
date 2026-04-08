import React from 'react'
import {Routes, Route } from "react-router"
import Navbar from './pages/Navbar/Navbar'
import Footer from './pages/Footer/footer';
import LoginSignup from './pages/LoginSignup/LoginSignup';
import SlotsSignIn from './pages/SignUp/SignUp';
import Home from './pages/Screen/Home';
import Playground from './pages/Playground/Playground';


const App = () => {
  return (
    <>
        <div className="bg-[#faf9f5] h-[100vh] max-h-screen w-[100vw]">
        {/* <Navbar /> */}
        <Routes>
           <Route path="/" element={<Home />}></Route>
           <Route path="/playground/:fileId/:folderId" element={<Playground/>}></Route>
          <Route path="/login" element={<LoginSignup />}></Route>
          <Route path="/signup" element={<SlotsSignIn />}></Route>
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App
