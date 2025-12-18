
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './include/Home';
import About from './include/About';
import Contact from './include/Contact';
import NavBar from './include/NavBar';
import Login from './include/Login';
import Registration from './include/Registration';
import './App.css';

function App() {
  return (
    <Router>
      <div className='App'>
         <div style={{ textAlign: 'center' }}>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        </div>
      </div>
    </Router>
  );
}
export default App