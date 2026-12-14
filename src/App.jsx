import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/Layout"
import About from "./pages/About"
import Careers from "./pages/Careers"
import Contact from "./pages/Contact"
import Corporate from "./pages/Corporate"
import Home from "./pages/Home"
import Industries from "./pages/Industries"
import NotFound from "./pages/NotFound"
import Privacy from "./pages/Privacy"
import ServiceDetail from "./pages/ServiceDetail"
import Services from "./pages/Services"
import Work from "./pages/Work"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:serviceId" element={<ServiceDetail />} />
          <Route path="work" element={<Work />} />
          <Route path="corporate" element={<Corporate />} />
          <Route path="industries" element={<Industries />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
