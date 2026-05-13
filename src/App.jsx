import { Route, Routes } from "react-router-dom";

import Header from "./Components/Header/Header";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Products from "./Pages/Products";
import Female from "./Pages/Female";
import Male from "./Pages/Male";

const App = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/products" element={<Products/>}/>
        
        <Route path="/male" element={<Male/>}/>
        <Route path="/female" element={<Female/>}/>
        
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
