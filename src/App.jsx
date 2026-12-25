
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Loader from "./components/Loader/Loader";
import Scroll from "./components/Scroll";
import Taller from "./pages/Taller";
import Home from "./pages/Home";
import Creaciones from "./pages/Creaciones";
import Navbar from "./components/Navbar/Navbar";
import Contacto from "./pages/Contacto";
import Footer from "./components/Footer/Footer";

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 5300);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {loading && <Loader />}

            <BrowserRouter>
                <Scroll />

                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/taller" element={<Taller />} />
                    <Route path="/colecciones" element={<Creaciones />} />
                    <Route path="/contacto" element={<Contacto />} />
                </Routes>

                <Footer />
            </BrowserRouter>
        </>
    );
}

export default App;
