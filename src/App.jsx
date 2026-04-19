import PublicLayout from "./pages/public/PublicLayout.jsx";
import Landing from "./pages/public/Landing.jsx";
import Home from "./pages/public/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Landing />} />
          <Route path="home" element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;