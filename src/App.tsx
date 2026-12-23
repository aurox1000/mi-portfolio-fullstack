import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Container from "./components/layout/Container";

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      {/* El contenedor ocupa la pantalla y organiza en columna */}
      <div className="min-h-screen flex flex-col">
        <Navbar />

        {/* flex-1: "crece para ocupar el espacio que sobre" */}
        <main className="flex-1">
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </Container>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
