import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function HomeSimple() {
  const location = useLocation();
  const participant = location.state?.participant;

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px',
      color: 'white'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', textAlign: 'center' }}>
          🎉 Welcome to Mahotsav 2026! 🎉
        </h1>
        
        {participant && (
          <div style={{ 
            background: 'rgba(255,255,255,0.2)', 
            padding: '30px', 
            borderRadius: '15px',
            marginBottom: '30px',
            textAlign: 'center'
          }}>
            <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>
              Hello, {participant.full_name}! 👋
            </h2>
            <p style={{ fontSize: '18px' }}>MHID: {participant.mhid}</p>
            <p style={{ fontSize: '18px' }}>Event: {participant.event_name || 'Not registered'}</p>
            <p style={{ fontSize: '18px' }}>
              Payment Status: 
              <span style={{ 
                padding: '5px 15px', 
                borderRadius: '20px',
                background: participant.paid_status === 'paid' ? '#10b981' : '#f59e0b',
                marginLeft: '10px'
              }}>
                {participant.paid_status}
              </span>
            </p>
          </div>
        )}

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginTop: '40px'
        }}>
          <Link to="/events" style={{ textDecoration: 'none' }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '30px', 
              borderRadius: '15px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'transform 0.3s'
            }}>
              <h3 style={{ fontSize: '24px', color: 'white', marginBottom: '10px' }}>
                📅 Events
              </h3>
              <p style={{ color: 'white' }}>Browse all events</p>
            </div>
          </Link>

          <Link to="/registration" style={{ textDecoration: 'none' }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '30px', 
              borderRadius: '15px',
              textAlign: 'center',
              cursor: 'pointer'
            }}>
              <h3 style={{ fontSize: '24px', color: 'white', marginBottom: '10px' }}>
                ✍️ Register
              </h3>
              <p style={{ color: 'white' }}>Register for events</p>
            </div>
          </Link>

          <Link to="/admin/login" style={{ textDecoration: 'none' }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '30px', 
              borderRadius: '15px',
              textAlign: 'center',
              cursor: 'pointer'
            }}>
              <h3 style={{ fontSize: '24px', color: 'white', marginBottom: '10px' }}>
                🔐 Admin
              </h3>
              <p style={{ color: 'white' }}>Admin dashboard</p>
            </div>
          </Link>
        </div>

        <div style={{ 
          marginTop: '60px', 
          textAlign: 'center',
          background: 'rgba(255,255,255,0.1)',
          padding: '40px',
          borderRadius: '15px'
        }}>
          <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>
            Mahotsav 2026 - For Eternal Harmony
          </h2>
          <p style={{ fontSize: '20px', marginBottom: '10px' }}>
            📅 February 5-7, 2026
          </p>
          <p style={{ fontSize: '18px' }}>
            Join us for an unforgettable cultural celebration!
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomeSimple;
