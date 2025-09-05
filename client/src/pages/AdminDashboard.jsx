import { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get('/analytics/summary').then(res => setData(res.data));
  }, []);

  if (!data) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>
      <p>Events: {data.totals.events}</p>
      <p>Tickets Sold: {data.totals.ticketsSold}</p>
      <p>Users: {data.totals.users}</p>
      <p>Revenue: SAR {data.totals.revenue}</p>
      <p><Link to="/admin/events">Manage Events</Link></p>
    </div>
  );
}