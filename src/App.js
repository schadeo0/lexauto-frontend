import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./index.css";

function Dashboard() {
  return <div className="content"><h1>📊 Dashboard</h1><p>Welcome to LexAuto</p></div>;
}

function Mandanten() {
  return <div className="content"><h1>👥 Mandanten</h1><div className="card">Client Management</div></div>;
}

function Belgeler() {
  return <div className="content"><h1>📄 Belgeler</h1><div className="card">Document Upload</div></div>;
}

function Akten() {
  return <div className="content"><h1>📁 Akten</h1><div className="card">Case Management</div></div>;
}

function Reports() {
  return <div className="content"><h1>📈 Reports</h1><div className="card">Analytics</div></div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <div className="sidebar">
          <h1>⚖️ LexAuto</h1>
          <Link to="/">📊 Dashboard</Link>
          <Link to="/mandanten">👥 Mandanten</Link>
          <Link to="/akten">📁 Akten</Link>
          <Link to="/belgeler">📄 Belgeler</Link>
          <Link to="/reports">📈 Reports</Link>
        </div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/mandanten" element={<Mandanten />} />
          <Route path="/akten" element={<Akten />} />
          <Route path="/belgeler" element={<Belgeler />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
