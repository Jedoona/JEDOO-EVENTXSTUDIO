import { useState } from 'react';
import API from '../api';
import { useAuth } from '../state/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'user', adminSecret:'' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');

    // ✅ Client-side password length check
    if (form.password.length < 6) {
      setErr('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', form);
      if (!data?.token) throw new Error('No token from server');
      localStorage.setItem('token', data.token);
      login(data.user, data.token);
      nav('/');
    } catch (e) {
      setErr(e.response?.data?.message || e.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 480, margin: '40px auto' }}>
      <h2>Create account</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 10 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}
          required
        />
        <input
          type="password"
          placeholder="Password (min 6)"
          value={form.password}
          onChange={(e)=>setForm({...form,password:e.target.value})}
          required
        />
        {/* Helper text for password */}
        <small style={{ color: '#555' }}>
          Password must be at least 6 characters long.
        </small>

        <select
          value={form.role}
          onChange={(e)=>setForm({...form,role:e.target.value})}
        >
          <option value="user">User</option>
          <option value="admin">Admin (requires secret)</option>
        </select>

        {form.role === 'admin' && (
          <input
            placeholder="Admin secret (2764)"
            value={form.adminSecret}
            onChange={(e)=>setForm({...form,adminSecret:e.target.value})}
          />
        )}

        {err && <div style={{ color: 'crimson' }}>{err}</div>}

        <button disabled={loading}>
          {loading ? 'Creating...' : 'Register'}
        </button>
      </form>
      <p style={{ marginTop: 12 }}>
        Have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}