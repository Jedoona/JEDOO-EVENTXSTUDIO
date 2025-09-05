import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const colors = ['#6ac1ff', '#9b87f5', '#2dd4bf', '#f59e0b', '#ef4444', '#22c55e', '#a855f7', '#7dd3fc'];

export function CategoryBar({ data }) {
  const arr = Object.entries(data || {}).map(([name, value]) => ({ name, value }));
  return (
    <div className="card">
      <div style={{ height: 260 }}>
        <ResponsiveContainer>
          <BarChart data={arr}>
            <XAxis dataKey="name" stroke="#a9b4c2"/>
            <YAxis stroke="#a9b4c2"/>
            <Tooltip />
            <Bar dataKey="value" fill="#6ac1ff" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function CategoryPie({ data }) {
  const arr = Object.entries(data || {}).map(([name, value]) => ({ name, value }));
  return (
    <div className="card">
      <div style={{ height: 260 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie dataKey="value" data={arr} outerRadius={90} fill="#9b87f5" label>
              {arr.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}