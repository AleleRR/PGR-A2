import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './index.css';

import ListarCategorias from './pages/categoria/ListarCategorias';
import FormCategoria from './pages/categoria/FormCategoria';
import ListarAlugueis from './pages/aluguel/ListarAlugueis';
import FormAluguel from './pages/aluguel/FormAluguel';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-house-door-fill me-2"></i>
          Aluguel de Móveis
        </Link>
        <div className="navbar-nav">
          <Link
            className={`nav-link ${location.pathname.startsWith('/categorias') ? 'active fw-bold' : ''}`}
            to="/categorias"
          >
            <i className="bi bi-tags-fill me-1"></i>
            Categorias
          </Link>
          <Link
            className={`nav-link ${location.pathname.startsWith('/alugueis') ? 'active fw-bold' : ''}`}
            to="/alugueis"
          >
            <i className="bi bi-clipboard-check-fill me-1"></i>
            Aluguéis
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-5 fw-bold">
        <i className="bi bi-house-door-fill me-3"></i>
        Sistema de Aluguel de Móveis
      </h1>
      <p className="lead text-muted mt-3">
        Gerencie categorias e aluguéis de forma simples e rápida.
      </p>
      <div className="d-flex justify-content-center gap-3 mt-4">
        <Link to="/categorias" className="btn btn-dark btn-lg">
          <i className="bi bi-tags-fill me-2"></i>Categorias
        </Link>
        <Link to="/alugueis" className="btn btn-secondary btn-lg">
          <i className="bi bi-clipboard-check-fill me-2"></i>Aluguéis
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<ListarCategorias />} />
          <Route path="/categorias/novo" element={<FormCategoria />} />
          <Route path="/categorias/editar/:id" element={<FormCategoria />} />
          <Route path="/alugueis" element={<ListarAlugueis />} />
          <Route path="/alugueis/novo" element={<FormAluguel />} />
          <Route path="/alugueis/editar/:id" element={<FormAluguel />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
