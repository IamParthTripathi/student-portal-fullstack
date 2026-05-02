import React from 'react';
export default function Card({ title, children, style={} }) {
  return (
    <div style={{background:'#fff',borderRadius:'10px',padding:'20px 24px',
      boxShadow:'0 1px 4px rgba(0,0,0,0.08)',border:'1px solid #e2e8f0',...style}}>
      {title && <h2 style={{fontSize:'15px',fontWeight:700,color:'#1e3a8a',
        marginBottom:'16px',paddingBottom:'10px',borderBottom:'1.5px solid #e2e8f0'}}>{title}</h2>}
      {children}
    </div>
  );
}
