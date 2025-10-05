import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return <h2>About Page</h2>;
}

function Contact() {
  return <h2>Contact Page</h2>;
}

function Home() {
  return (
    <div className="text-center mt-5">
      <div className="bg-light p-5 rounded shadow-sm">
        <h1 className="display-5 fw-bold text-primary mb-3">
          Welcome to My React Lab 🧪
        </h1>
        <p className="lead text-muted mb-4">
          Explore helpful resources, guides, and documentation below.
        </p>
        <a 
          href="https://react.dev" 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-primary btn-lg px-4"
        >
          Visit React Docs
        </a>
      </div>

      <div className="row mt-5 justify-content-center">
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow h-100">
            <div className="card-body">
              <h5 className="card-title text-success">📘 Download Guide</h5>
              <p className="card-text">Get the complete project setup and learning materials in one guide.</p>
              <a href="/files/guide.pdf" target="_blank" className="btn btn-outline-success w-100">
                Download PDF
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow h-100">
            <div className="card-body">
              <h5 className="card-title text-warning">⚙️ Read the Manual</h5>
              <p className="card-text">Dive deeper into how each component of the project works.</p>
              <a href="/files/manual.docx" target="_blank" className="btn btn-outline-warning w-100">
                Open Manual
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-secondary">Quick Navigation</h3>
        <div className="d-flex justify-content-center gap-3 mt-3">
          <a href="#section1" className="btn btn-info">Jump to Section 1</a>
          <a href="#section2" className="btn btn-secondary">Jump to Section 2</a>
        </div>
      </div>

      <div className="mt-5" id="section1">
        <div className="alert alert-info shadow-sm">
          <h4>Section 1</h4>
          <p>This section gives more insights about the project setup.</p>
        </div>
      </div>

      <div className="mt-5" id="section2">
        <div className="alert alert-secondary shadow-sm">
          <h4>Section 2</h4>
          <p>This section contains advanced configuration and examples.</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">My React Lab</Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4 mb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
