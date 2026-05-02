import React, { useEffect, useState } from 'react';
import { api } from '../api';
import Card from '../components/Card';

export default function Attendance() {
  const [students,  setStudents]  = useState([]);
  const [courses,   setCourses]   = useState([]);
  const [selStudent,setSelStudent] = useState('');
  const [stats,     setStats]     = useState([]);
  const [form,      setForm]      = useState({ course_id:'', status:'Present' });
  const [msg,       setMsg]       = useState('');

  useEffect(() => {
    api.get('/students').then(setStudents);
    api.get('/courses').then(setCourses);
  }, []);

  useEffect(() => {
    if (selStudent) api.get(`/attendance/stats/${selStudent}`).then(setStats);
  }, [selStudent]);

  const markAttendance = async () => {
    if (!selStudent || !form.course_id) { setMsg('Select student and course.'); return; }
    const res = await api.post('/attendance', {
      student_id: +selStudent, course_id: +form.course_id, status: form.status
    });
    setMsg(res.message || res.error);
    api.get(`/attendance/stats/${selStudent}`).then(setStats);
  };

  const pctColor = p => p >= 75 ? '#22c55e' : p >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 1.6fr',gap:'20px'}}>
      <div>
        <Card title="Mark Attendance" style={{marginBottom:'16px'}}>
          <label style={{fontSize:'12px',fontWeight:600,color:'#374151',display:'block',marginBottom:'3px'}}>STUDENT</label>
          <select value={selStudent} onChange={e=>setSelStudent(e.target.value)}
            style={{width:'100%',padding:'8px',border:'1px solid #d1d5db',borderRadius:'6px',fontSize:'13px',marginBottom:'10px'}}>
            <option value="">Select student...</option>
            {students.map(s=><option key={s.id} value={s.id}>{s.name} ({s.roll_no})</option>)}
          </select>

          <label style={{fontSize:'12px',fontWeight:600,color:'#374151',display:'block',marginBottom:'3px'}}>COURSE</label>
          <select value={form.course_id} onChange={e=>setForm(p=>({...p,course_id:e.target.value}))}
            style={{width:'100%',padding:'8px',border:'1px solid #d1d5db',borderRadius:'6px',fontSize:'13px',marginBottom:'10px'}}>
            <option value="">Select course...</option>
            {courses.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <label style={{fontSize:'12px',fontWeight:600,color:'#374151',display:'block',marginBottom:'3px'}}>STATUS</label>
          <select value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))}
            style={{width:'100%',padding:'8px',border:'1px solid #d1d5db',borderRadius:'6px',fontSize:'13px',marginBottom:'12px'}}>
            {['Present','Absent','Late'].map(s=><option key={s}>{s}</option>)}
          </select>

          {msg && <p style={{fontSize:'12px',color:'#22c55e',marginBottom:'8px'}}>{msg}</p>}
          <button onClick={markAttendance}
            style={{width:'100%',padding:'9px',background:'#1e3a8a',color:'#fff',
            border:'none',borderRadius:'6px',fontWeight:600,cursor:'pointer',fontSize:'13px'}}>
            Mark Attendance
          </button>
        </Card>
      </div>

      <Card title={selStudent ? `Attendance Stats — ${students.find(s=>s.id==selStudent)?.name||''}` : 'Attendance Stats'}>
        {!selStudent
          ? <p style={{color:'#6b7280',fontSize:'13px'}}>Select a student to view attendance stats.</p>
          : stats.length === 0
          ? <p style={{color:'#6b7280',fontSize:'13px'}}>No attendance records yet.</p>
          : stats.map(s => (
            <div key={s.course} style={{marginBottom:'14px'}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'5px'}}>
                <span style={{fontSize:'13px',fontWeight:600}}>{s.course}</span>
                <span style={{fontSize:'13px',fontWeight:700,color:pctColor(s.percentage)}}>
                  {s.percentage}% ({s.present}/{s.total})
                </span>
              </div>
              <div style={{background:'#e2e8f0',borderRadius:'99px',height:'8px'}}>
                <div style={{width:`${s.percentage}%`,background:pctColor(s.percentage),
                  borderRadius:'99px',height:'8px',transition:'width 0.4s'}}/>
              </div>
              {s.percentage < 75 &&
                <p style={{fontSize:'11px',color:'#ef4444',marginTop:'3px'}}>⚠ Below 75% — attendance shortage</p>}
            </div>
          ))
        }
      </Card>
    </div>
  );
}
