import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'applicant' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const [err, setErr] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', form);
      login(res.data);
      nav('/');
    } catch (error) {
      setErr(error.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <div>
      <h3>Signup</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row"><input placeholder="Name" name="name" value={form.name} onChange={handleChange} required /></div>
        <div className="form-row"><input placeholder="Email" name="email" type="email" value={form.email} onChange={handleChange} required /></div>
        <div className="form-row"><input placeholder="Password" name="password" type="password" value={form.password} onChange={handleChange} required /></div>
        <div className="form-row">
          <label>
            Role:
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="applicant">Applicant</option>
              <option value="employer">Employer</option>
            </select>
          </label>
        </div>
        {err && <div style={{color:'red'}}>{err}</div>}
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
