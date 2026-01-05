import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Services from "./pages/Services"
import Navbar from "./components/Navbar"
import { ServicesProvider } from "./context/ServicesContext"

export default function App() {
  return (
    <ServicesProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </BrowserRouter>
    </ServicesProvider>
  )
}
