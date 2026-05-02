import React, { useEffect, useState } from 'react';
import { api } from '../api';
import Card from '../components/Card';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  useEffect(() => { api.get('/courses').then(setCourses); }, []);

  const totalCredits = courses.reduce((s,c) => s + c.credits, 0);

  return (
    <div>
      <h1 style={{fontSize:'22px',fontWeight:700,color:'#111827',marginBottom:'20px'}}>Courses</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'6px',marginBottom:'20px'}}>
        {[
          {label:'Total Courses', value:courses.length, color:'#3b82f6'},
          {label:'Total Credits', value:totalCredits,   color:'#8b5cf6'},
          {label:'Faculty',       value:new Set(courses.map(c=>c.faculty)).size, color:'#22c55e'},
        ].map(s=>(
          <Card key={s.label} style={{textAlign:'center',padding:'14px'}}>
            <div style={{fontSize:'24px',fontWeight:700,color:s.color}}>{s.value}</div>
            <div style={{fontSize:'12px',color:'#6b7280',marginTop:'2px'}}>{s.label}</div>
          </Card>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
        {courses.map(c => (
          <Card key={c.id}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
              <div>
                <div style={{fontWeight:700,fontSize:'15px',color:'#1e3a8a'}}>{c.name}</div>
                <div style={{fontSize:'12px',color:'#6b7280',marginTop:'4px'}}>{c.faculty}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <span style={{background:'#eff6ff',color:'#1e40af',padding:'2px 8px',
                  borderRadius:'12px',fontSize:'12px',fontWeight:600}}>{c.code}</span>
                <div style={{fontSize:'12px',color:'#6b7280',marginTop:'4px'}}>{c.credits} credits</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
