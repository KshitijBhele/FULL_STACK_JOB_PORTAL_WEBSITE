import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const [err, setErr] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      login(res.data);
      nav('/');
    } catch (error) {
      setErr(error.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row"><input placeholder="Email" name="email" type="email" value={form.email} onChange={handleChange} required /></div>
        <div className="form-row"><input placeholder="Password" name="password" type="password" value={form.password} onChange={handleChange} required /></div>
        {err && <div style={{color:'red'}}>{err}</div>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
