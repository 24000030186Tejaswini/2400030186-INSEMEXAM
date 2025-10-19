import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/courses";
import Contact from "./pages/contact";
import "./App.css";

function App() {
  return (
    <Router>
      <div>
        <nav className="nav-bar">
          <ul>
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? "active-link" : ""}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses" className={({ isActive }) => isActive ? "active-link" : ""}>
                Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;



