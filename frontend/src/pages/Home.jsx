import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title:'', company:'', location:'', description:'', salary:'' });
  const [msg, setMsg] = useState('');

  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs');
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/jobs', form);
      setMsg('Job created');
      setForm({ title:'', company:'', location:'', description:'', salary:'' });
      fetchJobs();
      setTimeout(()=>setMsg(''),2000);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error');
      setTimeout(()=>setMsg(''),3000);
    }
  };

  const handleApply = async (jobId) => {
    try {
      await api.post(`/jobs/${jobId}/apply`, { resumeLink: '' });
      alert('Applied successfully');
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <h3>Jobs</h3>

      {user && user.role === 'employer' && (
        <div style={{marginBottom:20}}>
          <h4>Create Job</h4>
          <form onSubmit={handleCreate}>
            <input name="title" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} required />
            <input name="company" placeholder="Company" value={form.company} onChange={(e)=>setForm({...form, company:e.target.value})} required />
            <input name="location" placeholder="Location" value={form.location} onChange={(e)=>setForm({...form, location:e.target.value})} />
            <textarea name="description" placeholder="Description" value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})} />
            <input name="salary" placeholder="Salary" value={form.salary} onChange={(e)=>setForm({...form, salary:e.target.value})} />
            <button type="submit">Create</button>
            {msg && <div>{msg}</div>}
          </form>
        </div>
      )}

      <div>
        {jobs.length === 0 && <div>No jobs yet</div>}
        {jobs.map(job => (
          <div className="job" key={job._id}>
            <h4>{job.title} <small>at {job.company}</small></h4>
            <p>{job.location} — {job.salary}</p>
            <p>{job.description}</p>
            <p><small>Posted by: {job.createdBy?.name || 'Unknown'}</small></p>
            <p><small>Applicants: {job.applicants?.length || 0}</small></p>
            {user && user.role === 'applicant' && (
              <button onClick={() => handleApply(job._id)}>Apply</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
