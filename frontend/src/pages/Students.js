import React, { useEffect, useState } from 'react';
import { api } from '../api';
import Card from '../components/Card';

const EMPTY = { name:'', email:'', roll_no:'', branch:'CSE', semester:7, cgpa:'' };
const INPUT_STYLE = {
  width:'100%', padding:'8px 10px', border:'1px solid #d1d5db',
  borderRadius:'6px', fontSize:'13px', outline:'none'
};

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm]         = useState(EMPTY);
  const [msg,  setMsg]          = useState('');

  const load = () => api.get('/students').then(setStudents);
  useEffect(() => { load(); }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.roll_no) {
      setMsg('Please fill all required fields.'); return;
    }
    const res = await api.post('/students', {...form, semester:+form.semester, cgpa:+form.cgpa});
    setMsg(res.message || res.error);
    if (res.message) { setForm(EMPTY); load(); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    await api.delete(`/students/${id}`);
    load();
  };

  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 1.8fr',gap:'20px'}}>
      <Card title="Add New Student">
        {['name','email','roll_no','branch','semester','cgpa'].map(f => (
          <div key={f} style={{marginBottom:'10px'}}>
            <label style={{fontSize:'12px',fontWeight:600,color:'#374151',display:'block',marginBottom:'3px'}}>
              {f.replace('_',' ').toUpperCase()}
            </label>
            <input style={INPUT_STYLE} value={form[f]}
              onChange={e => setForm(p => ({...p,[f]:e.target.value}))}
              placeholder={f === 'cgpa' ? '0.00' : `Enter ${f.replace('_',' ')}`}
            />
          </div>
        ))}
        {msg && <p style={{fontSize:'12px',color:msg.includes('error')||msg.includes('exist')?'#ef4444':'#22c55e',marginBottom:'8px'}}>{msg}</p>}
        <button onClick={handleSubmit} style={{width:'100%',padding:'9px',
          background:'#1e3a8a',color:'#fff',border:'none',borderRadius:'6px',
          fontWeight:600,cursor:'pointer',fontSize:'13px'}}>
          Add Student
        </button>
      </Card>

      <Card title={`All Students (${students.length})`}>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:'13px'}}>
          <thead>
            <tr>{['Name','Roll No','Email','CGPA',''].map(h=>(
              <th key={h} style={{textAlign:'left',padding:'7px 10px',background:'#f8fafc',
                borderBottom:'1px solid #e2e8f0',color:'#475569',fontWeight:600,fontSize:'12px'}}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={{borderBottom:'1px solid #f1f5f9'}}>
                <td style={{padding:'8px 10px',fontWeight:500}}>{s.name}</td>
                <td style={{padding:'8px 10px',color:'#6b7280'}}>{s.roll_no}</td>
                <td style={{padding:'8px 10px',color:'#6b7280',fontSize:'12px'}}>{s.email}</td>
                <td style={{padding:'8px 10px'}}>
                  <span style={{background:'#dbeafe',color:'#1e40af',padding:'2px 8px',
                    borderRadius:'12px',fontWeight:600,fontSize:'12px'}}>{s.cgpa}</span>
                </td>
                <td style={{padding:'8px 10px'}}>
                  <button onClick={() => handleDelete(s.id)}
                    style={{background:'#fef2f2',color:'#ef4444',border:'1px solid #fecaca',
                    borderRadius:'4px',padding:'3px 10px',cursor:'pointer',fontSize:'12px',fontWeight:600}}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
