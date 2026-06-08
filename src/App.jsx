import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import CitasPage from './pages/CitasPage';
import HistorialPage from './pages/HistorialPage';
import HomePage from './pages/HomePage';

function App() {
    return (
        <Router>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
                <div className="container-fluid px-4">
                    <span className="navbar-brand fw-bold">
                        <i className="fas fa-hospital me-2"></i>ECE-FIAD
                    </span>
                    <div className="navbar-nav ms-auto">
                        <NavLink className="nav-link text-white" to="/">
                            <i className="fas fa-home me-1"></i> Inicio
                        </NavLink>
                        <NavLink className="nav-link text-white" to="/citas">
                            <i className="fas fa-calendar-alt me-1"></i> Citas
                        </NavLink>
                        <NavLink className="nav-link text-white" to="/historial">
                            <i className="fas fa-history me-1"></i> Historial
                        </NavLink>
                    </div>
                </div>
            </nav>
            <div className="container-fluid px-4 mt-4">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/citas/*" element={<CitasPage />} />
                    <Route path="/historial" element={<HistorialPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;