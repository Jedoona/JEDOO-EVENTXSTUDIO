import { useState } from 'react';
import API from '../api';
import { useAuth } from '../state/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      const { data } = await API.post('/auth/login', form);
      if (!data?.token) throw new Error('No token from server');
      localStorage.setItem('token', data.token);
      login(data.user, data.token);
      nav('/');
    } catch (e) {
      setErr(e.response?.data?.message || e.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 420, margin: '40px auto' }}>
      <h2>Welcome back</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 10 }}>
        <input type="email" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} required />
        {err && <div style={{ color: 'crimson' }}>{err}</div>}
        <button disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      <p style={{ marginTop: 12 }}>No account? <Link to="/register">Register</Link></p>
    </div>
  );
}