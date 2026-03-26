"use client";
import { useState } from "react";

export default function Home() {
  const [modal, setModal] = useState<{open: boolean, service: string}>({open: false, service: ''});
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');

  const openModal = (service: string) => {
    setName('');
    setDetails('');
    setModal({open: true, service});
  };

  const sendWhatsApp = () => {
    if (!name || !details) return;
    const msg = `طلب خدمة: ${modal.service}%0Aالاسم: ${name}%0Aالتفاصيل: ${details}`;
    window.open(`https://wa.me/966597716371?text=${msg}`, '_blank');
    setModal({open: false, service: ''});
  };

  return (
    <main style={{backgroundColor: '#111', minHeight: '100vh', fontFamily: 'sans-serif', color: 'white', overflow: 'hidden'}}>

      {/* MODAL */}
      {modal.open && (
        <div style={{position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'}}>
          <div style={{backgroundColor: '#1e1e1e', borderRadius: '16px', padding: '32px', width: '100%', maxWidth: '440px', border: '1px solid #333', boxShadow: '0 25px 60px rgba(0,0,0,0.5)'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
              <div>
                <p style={{color: '#4ade80', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 4px'}}>طلب خدمة</p>
                <h2 style={{color: 'white', fontSize: '20px', fontWeight: 'bold', margin: 0}}>{modal.service}</h2>
              </div>
              <button onClick={() => setModal({open: false, service: ''})} style={{background: '#333', border: 'none', color: '#aaa', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', fontSize: '16px'}}>✕</button>
            </div>
            <div style={{marginBottom: '16px'}}>
              <label style={{color: '#aaa', fontSize: '12px', display: 'block', marginBottom: '6px'}}>الاسم</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="اكتب اسمك..." style={{width: '100%', backgroundColor: '#333', border: '1px solid #444', borderRadius: '8px', padding: '12px', color: 'white', fontSize: '14px', outline: 'none', boxSizing: 'border-box'}} />
            </div>
            <div style={{marginBottom: '24px'}}>
              <label style={{color: '#aaa', fontSize: '12px', display: 'block', marginBottom: '6px'}}>تفاصيل الطلب</label>
              <textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="اكتب تفاصيل طلبك..." rows={4} style={{width: '100%', backgroundColor: '#333', border: '1px solid #444', borderRadius: '8px', padding: '12px', color: 'white', fontSize: '14px', outline: 'none', resize: 'none', boxSizing: 'border-box'}} />
            </div>
            <div style={{display: 'flex', gap: '10px'}}>
              <button onClick={sendWhatsApp} disabled={!name || !details} style={{flex: 1, backgroundColor: !name || !details ? '#1a3a1a' : '#25d366', color: 'white', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '14px', fontWeight: 'bold', cursor: !name || !details ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                <span>📱</span> إرسال على واتساب
              </button>
              <button onClick={() => setModal({open: false, service: ''})} style={{backgroundColor: '#333', color: '#aaa', border: 'none', borderRadius: '10px', padding: '14px 20px', fontSize: '14px', cursor: 'pointer'}}>إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {/* HERO - Full width with diagonal background */}
      <section style={{position: 'relative', minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden'}}>

        {/* Diagonal background shapes */}
        <div style={{position: 'absolute', inset: 0, zIndex: 0}}>
          <div style={{position: 'absolute', top: 0, right: '30%', width: '60%', height: '100%', backgroundColor: '#1e1e1e', transform: 'skewX(-8deg)', transformOrigin: 'top'}} />
          <div style={{position: 'absolute', top: 0, right: '10%', width: '30%', height: '70%', backgroundColor: '#252525', transform: 'skewX(-8deg)', transformOrigin: 'top'}} />
        </div>

        {/* LEFT SIDE */}
        <div style={{position: 'relative', zIndex: 2, padding: '60px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          
          {/* Big Name */}
          <div>
            <h1 style={{fontSize: 'clamp(70px, 9vw, 140px)', fontWeight: '900', lineHeight: '0.88', letterSpacing: '-3px', color: 'white', margin: '0 0 16px 0', textTransform: 'uppercase'}}>
              KHALID<br />ELMO-<br />HAMMADI
            </h1>
            <p style={{fontSize: '12px', letterSpacing: '5px', color: '#777', textTransform: 'uppercase', marginBottom: '40px'}}>
              SR. PERSONAL CARE DIVISION MANAGER
            </p>
          </div>

          {/* About Box */}
          <div style={{backgroundColor: 'rgba(40,40,40,0.9)', borderRadius: '12px', padding: '24px', maxWidth: '380px'}}>
            <h3 style={{color: 'white', fontWeight: 'bold', marginBottom: '16px', fontSize: '15px'}}>A brief overview of me</h3>
            {[
              {num: '10+', label: 'Years Experience'},
              {num: '5,600+', label: 'SKUs Managed'},
              {num: '8+', label: 'Certifications'},
              {num: '3+', label: 'Companies'},
            ].map(s => (
              <div key={s.label} style={{display: 'flex', gap: '16px', marginBottom: '10px', alignItems: 'center'}}>
                <span style={{color: '#4ade80', fontWeight: '900', fontSize: '18px', minWidth: '70px'}}>{s.num}</span>
                <span style={{color: '#bbb', fontSize: '13px'}}>{s.label}</span>
              </div>
            ))}
            <p style={{color: '#999', fontSize: '12px', lineHeight: '1.8', marginTop: '16px'}}>
              Strategic Commercial Leader with 10+ years in pharma retail, specializing in Category Management, driving performance across pricing, promotions, procurement, and supplier negotiations.
            </p>
          </div>

          {/* Skills */}
          <div style={{marginTop: '30px'}}>
            <h3 style={{color: '#4ade80', fontWeight: 'bold', letterSpacing: '3px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '12px'}}>SKILLS</h3>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 24px'}}>
              {['Category Management','Assortment Planning','Pricing Strategy','Planogram Development','Procurement & Negotiation','P&L Ownership','Supplier Relations','Data Analysis','Budget Forecasting','Team Leadership'].map(skill => (
                <p key={skill} style={{color: '#888', fontSize: '12px', margin: '3px 0'}}>{skill}</p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div style={{marginTop: '30px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center'}}>
            <span style={{color: '#888', fontSize: '12px'}}>📍 Jeddah, KSA</span>
            <span style={{color: '#888', fontSize: '12px'}}>📞 +966 0597716371</span>
            <span style={{color: '#888', fontSize: '12px'}}>✉️ kh_mohamady47@yahoo.com</span>
            <a href="https://linkedin.com/in/khalid-a-elmohammadi-9473bb141" target="_blank" style={{backgroundColor: '#0077b5', color: 'white', padding: '6px 14px', borderRadius: '6px', fontSize: '12px', textDecoration: 'none', fontWeight: 'bold'}}>💼 LinkedIn</a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={{position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '40px 40px 40px 20px'}}>

          {/* Education box top right */}
          <div style={{alignSelf: 'flex-end', backgroundColor: 'rgba(40,40,40,0.9)', borderRadius: '10px', padding: '16px 20px', marginBottom: '20px'}}>
            <p style={{color: '#4ade80', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 6px', fontWeight: 'bold'}}>EDUCATION</p>
            <p style={{color: '#ccc', fontSize: '13px', margin: 0}}>Bachelor of Pharmaceutical Sciences</p>
            <p style={{color: '#777', fontSize: '12px', margin: '2px 0 0'}}>Al-Azhar University · 2009–2014</p>
          </div>

          {/* Photo */}
          <div style={{position: 'relative', width: '260px'}}>
            <img src="/photo.jpeg" alt="Khalid" style={{width: '100%', height: '380px', objectFit: 'cover', objectPosition: 'top', borderRadius: '12px', display: 'block', filter: 'grayscale(20%)'}} />
          </div>

          {/* Timeline */}
          <div style={{width: '100%', marginTop: '24px'}}>
            {[
              {year: '2024–Now', role: 'Commercial Division Manager', company: 'United Pharmaceuticals'},
              {year: '2022–2024', role: 'Category Manager', company: 'United Pharmaceuticals'},
              {year: '2015–2022', role: 'Community Pharmacist', company: 'United Pharmaceuticals'},
              {year: '2017–2018', role: 'Hospital Pharmacist', company: 'Ministry of Health'},
            ].map(exp => (
              <div key={exp.year} style={{display: 'flex', gap: '12px', marginBottom: '14px', alignItems: 'flex-start'}}>
                <span style={{backgroundColor: '#2a2a2a', color: '#4ade80', fontSize: '10px', padding: '3px 8px', borderRadius: '5px', whiteSpace: 'nowrap', fontWeight: 'bold', border: '1px solid #333'}}>{exp.year}</span>
                <div>
                  <p style={{color: 'white', fontWeight: '600', fontSize: '13px', margin: '0 0 2px'}}>{exp.company}</p>
                  <p style={{color: '#777', fontSize: '11px', fontStyle: 'italic', margin: 0}}>{exp.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Services */}
          <div style={{backgroundColor: 'rgba(40,40,40,0.9)', borderRadius: '12px', padding: '16px', width: '100%', marginTop: '16px'}}>
            <h3 style={{color: '#4ade80', fontWeight: 'bold', letterSpacing: '2px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '12px'}}>SERVICES</h3>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px'}}>
              {[
                {icon: '📊', title: 'Category Management'},
                {icon: '🛍️', title: 'Assortment Strategies'},
                {icon: '💰', title: 'Pricing Strategies'},
                {icon: '🗂️', title: 'Planogram Development'},
              ].map(s => (
                <div key={s.title} onClick={() => openModal(s.title)}
                  style={{backgroundColor: '#333', borderRadius: '8px', padding: '12px', textAlign: 'center', cursor: 'pointer'}}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#444')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#333')}>
                  <div style={{fontSize: '22px', marginBottom: '4px'}}>{s.icon}</div>
                  <p style={{color: '#ddd', fontSize: '10px', margin: 0, fontWeight: '600'}}>{s.title}</p>
                  <p style={{color: '#4ade80', fontSize: '9px', margin: '3px 0 0'}}>اضغط للطلب</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}