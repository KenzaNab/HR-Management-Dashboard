import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const DEPT_COLORS = ['#6366f1','#8b5cf6','#ec4899','#f43f5e','#f97316','#eab308'];

const s = {
  app: { fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', background: '#f8fafc', minHeight: '100vh', color: '#1e293b' },
  nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 2rem', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { fontSize: 18, fontWeight: 700, color: '#6366f1' },
  page: { maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 },
  statCard: { background: '#fff', borderRadius: 12, padding: '1.25rem', border: '1px solid #e2e8f0' },
  statLabel: { fontSize: 13, color: '#94a3b8', marginBottom: 4 },
  statVal: { fontSize: 24, fontWeight: 700 },
  chartRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 },
  card: { background: '#fff', borderRadius: 12, padding: '1.25rem', border: '1px solid #e2e8f0' },
  cardTitle: { fontSize: 15, fontWeight: 600, marginBottom: 16 },
  toolbar: { display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' },
  inp: { padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none' },
  addBtn: { background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '10px 12px', fontSize: 12, color: '#94a3b8', fontWeight: 500, borderBottom: '1px solid #e2e8f0' },
  td: { padding: '12px', fontSize: 14, borderBottom: '1px solid #f1f5f9' },
  badge: (status) => ({ display: 'inline-block', fontSize: 11, padding: '2px 8px', borderRadius: 20, background: status === 'ACTIVE' ? '#e1f5ee' : '#faeeda', color: status === 'ACTIVE' ? '#085041' : '#633806' }),
  modal: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  modalBox: { background: '#fff', borderRadius: 16, padding: '2rem', width: 440, maxHeight: '90vh', overflowY: 'auto' },
  formInp: { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, marginBottom: 12, boxSizing: 'border-box', outline: 'none' },
  saveBtn: { background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer' },
};

const DEPTS = ['Engineering','Marketing','HR','Finance','Management','Sales'];

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', department:'Engineering', position:'', salary:'', phone:'' });

  const load = async () => {
    const params = {};
    if (search) params.search = search;
    if (deptFilter) params.dept = deptFilter;
    const [emp, st] = await Promise.all([axios.get('/api/employees', { params }), axios.get('/api/employees/stats')]);
    setEmployees(emp.data); setStats(st.data);
  };
  useEffect(() => { load(); }, [search, deptFilter]);

  const save = async (e) => {
    e.preventDefault();
    const payload = { ...form, salary: parseFloat(form.salary) || null };
    if (editing) await axios.put(`/api/employees/${editing.id}`, payload);
    else await axios.post('/api/employees', payload);
    setShowModal(false); setEditing(null);
    setForm({ firstName:'', lastName:'', email:'', department:'Engineering', position:'', salary:'', phone:'' });
    load();
  };

  const del = async (id) => { if (window.confirm('Delete?')) { await axios.delete(`/api/employees/${id}`); load(); } };
  const edit = (emp) => { setEditing(emp); setForm({ firstName:emp.firstName, lastName:emp.lastName, email:emp.email, department:emp.department, position:emp.position, salary:emp.salary||'', phone:emp.phone||'' }); setShowModal(true); };

  const deptChartData = stats ? {
    labels: stats.byDepartment?.map(d => d.department) || [],
    datasets: [{ data: stats.byDepartment?.map(d => d.count) || [], backgroundColor: DEPT_COLORS }]
  } : null;

  const salaryChartData = stats ? {
    labels: stats.byDepartment?.map(d => d.department) || [],
    datasets: [{ label: 'Avg Salary (€)', data: stats.byDepartment?.map(d => d.avgSalary) || [], backgroundColor: '#6366f1' }]
  } : null;

  return (
    <div style={s.app}>
      <nav style={s.nav}>
        <span style={s.logo}>HR Dashboard</span>
        <span style={{ fontSize: 13, color: '#94a3b8' }}>{stats?.total || 0} employees</span>
      </nav>
      <div style={s.page}>
        {stats && (
          <div style={s.statsRow}>
            {[['Total Employees', stats.total, '#6366f1'],['Active', stats.active, '#22c55e'],['On Leave', stats.onLeave, '#f97316'],['Avg Salary', `€${stats.avgSalary?.toLocaleString()}`, '#8b5cf6']].map(([label, val, color]) => (
              <div key={label} style={s.statCard}>
                <p style={s.statLabel}>{label}</p>
                <p style={{ ...s.statVal, color }}>{val}</p>
              </div>
            ))}
          </div>
        )}
        {deptChartData && (
          <div style={s.chartRow}>
            <div style={s.card}>
              <h3 style={s.cardTitle}>Employees by Department</h3>
              <Doughnut data={deptChartData} options={{ plugins: { legend: { position: 'bottom' } } }} />
            </div>
            <div style={s.card}>
              <h3 style={s.cardTitle}>Average Salary by Department</h3>
              <Bar data={salaryChartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>
          </div>
        )}
        <div style={s.card}>
          <div style={s.toolbar}>
            <input style={s.inp} placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} />
            <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} style={s.inp}>
              <option value="">All departments</option>
              {DEPTS.map(d => <option key={d}>{d}</option>)}
            </select>
            <button style={s.addBtn} onClick={() => { setEditing(null); setShowModal(true); }}>+ Add Employee</button>
          </div>
          <table style={s.table}>
            <thead>
              <tr>{['Name','Email','Department','Position','Salary','Status',''].map(h => <th key={h} style={s.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td style={s.td}><span style={{ fontWeight: 500 }}>{emp.firstName} {emp.lastName}</span></td>
                  <td style={{ ...s.td, color: '#94a3b8', fontSize: 13 }}>{emp.email}</td>
                  <td style={s.td}>{emp.department}</td>
                  <td style={s.td}>{emp.position}</td>
                  <td style={s.td}>{emp.salary ? `€${emp.salary.toLocaleString()}` : '—'}</td>
                  <td style={s.td}><span style={s.badge(emp.status)}>{emp.status}</span></td>
                  <td style={s.td}>
                    <button onClick={() => edit(emp)} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', marginRight: 8, fontSize: 13 }}>Edit</button>
                    <button onClick={() => del(emp.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 13 }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && (
        <div style={s.modal} onClick={() => setShowModal(false)}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>{editing ? 'Edit' : 'Add'} Employee</h3>
            <form onSubmit={save}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input style={s.formInp} placeholder="First name" value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} required />
                <input style={s.formInp} placeholder="Last name" value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})} required />
              </div>
              <input style={s.formInp} type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
              <select value={form.department} onChange={e=>setForm({...form,department:e.target.value})} style={s.formInp}>
                {DEPTS.map(d=><option key={d}>{d}</option>)}
              </select>
              <input style={s.formInp} placeholder="Position" value={form.position} onChange={e=>setForm({...form,position:e.target.value})} required />
              <input style={s.formInp} type="number" placeholder="Salary (€)" value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})} />
              <input style={s.formInp} placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" style={s.saveBtn}>Save</button>
                <button type="button" onClick={() => setShowModal(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
