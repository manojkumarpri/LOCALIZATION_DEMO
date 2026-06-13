import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import IcuDemo from './pages/IcuDemo';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/icuDemo" element={<IcuDemo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;