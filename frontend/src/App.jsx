import React, { useContext } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthContext } from './context/AuthContext';

export default function App() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Job Portal</h2>
        <div>
          <nav>
            <Link to="/">Home</Link>
            {!user && <Link to="/signup">Signup</Link>}
            {!user && <Link to="/login">Login</Link>}
          </nav>
        </div>
        <div>
          {user ? (
            <>
              <small>{user.name} ({user.role})</small>{' '}
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : null}
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}
