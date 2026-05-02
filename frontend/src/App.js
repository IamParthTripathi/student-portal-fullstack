import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Attendance from './pages/Attendance';
import Dashboard from './pages/Dashboard';

const NAV_LINKS = [
  { to: '/',           label: '📊 Dashboard'  },
  { to: '/students',   label: '🎓 Students'    },
  { to: '/courses',    label: '📚 Courses'     },
  { to: '/attendance', label: '✅ Attendance'  },
];

function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav style={{background:'#1e3a8a',padding:'0 24px',display:'flex',alignItems:'center',gap:'8px',height:'54px'}}>
      <span style={{color:'#fff',fontWeight:700,fontSize:'16px',marginRight:'24px'}}>
        🏫 GEC Student Portal
      </span>
      {NAV_LINKS.map(l => (
        <Link key={l.to} to={l.to} style={{
          color: pathname===l.to ? '#fbbf24' : '#cbd5e1',
          textDecoration:'none', padding:'6px 12px', borderRadius:'6px',
          background: pathname===l.to ? 'rgba(255,255,255,0.1)' : 'transparent',
          fontSize:'13.5px', fontWeight: pathname===l.to ? 600 : 400,
          transition:'all 0.15s'
        }}>{l.label}</Link>
      ))}
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <main style={{maxWidth:'1100px',margin:'28px auto',padding:'0 20px'}}>
        <Routes>
          <Route path="/"           element={<Dashboard />} />
          <Route path="/students"   element={<Students />}  />
          <Route path="/courses"    element={<Courses />}   />
          <Route path="/attendance" element={<Attendance />}/>
        </Routes>
      </main>
    </Router>
  );
}
