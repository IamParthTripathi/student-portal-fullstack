import React, { useEffect, useState } from 'react';
import { api } from '../api';
import Card from '../components/Card';

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [courses,  setCourses]  = useState([]);

  useEffect(() => {
    api.get('/students').then(setStudents);
    api.get('/courses').then(setCourses);
  }, []);

  const avgCgpa = students.length
    ? (students.reduce((s,x) => s + x.cgpa, 0) / students.length).toFixed(2) : 0;

  const stats = [
    { label:'Total Students', value: students.length, icon:'🎓', color:'#3b82f6' },
    { label:'Total Courses',  value: courses.length,  icon:'📚', color:'#8b5cf6' },
    { label:'Average CGPA',   value: avgCgpa,         icon:'📈', color:'#22c55e' },
    { label:'Departments',    value: 1,               icon:'🏛️', color:'#f59e0b' },
  ];

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:700,color:'#111827',marginBottom:'20px'}}>
        Dashboard Overview
      </h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'16px',marginBottom:'24px'}}>
        {stats.map(s => (
          <Card key={s.label} style={{textAlign:'center'}}>
            <div style={{fontSize:'28px'}}>{s.icon}</div>
            <div style={{fontSize:'28px',fontWeight:700,color:s.color,margin:'4px 0'}}>{s.value}</div>
            <div style={{fontSize:'12px',color:'#6b7280'}}>{s.label}</div>
          </Card>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr',gap:'16px'}}>
        <Card title="All Students">
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'13px'}}>
            <thead>
              <tr>{['Name','Roll No','Branch','Sem','CGPA'].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'6px 10px',background:'#f8fafc',
                  borderBottom:'1px solid #e2e8f0',color:'#475569',fontWeight:600}}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} style={{borderBottom:'1px solid #f1f5f9'}}>
                  {[s.name,s.roll_no,s.branch,s.semester,s.cgpa].map((v,i)=>(
                    <td key={i} style={{padding:'8px 10px',color:'#374151'}}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Courses Offered">
          {courses.map(c => (
            <div key={c.id} style={{padding:'10px 0',borderBottom:'1px solid #f1f5f9'}}>
              <div style={{fontWeight:600,fontSize:'13.5px',color:'#1e3a8a'}}>{c.name}</div>
              <div style={{fontSize:'12px',color:'#6b7280',marginTop:'2px'}}>
                {c.code} · {c.credits} credits · {c.faculty}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
