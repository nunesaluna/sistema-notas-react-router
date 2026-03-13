import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SistemaNotas from './pages/SistemaNotas';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notas" element={<SistemaNotas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;