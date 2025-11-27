import React from 'react'
import Chat from './components/Chat'
import AdminUpload from './components/AdminUpload'

export default function App(){
  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      background: '#f5f5f5',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '60px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        zIndex: 100
      }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>🚀 AI Support Chat</h1>
      </div>

      {/* Main Content */}
      <div style={{
        display: 'flex',
        width: '100%',
        marginTop: '60px',
        gap: '16px',
        padding: '16px'
      }}>
        {/* Chat Panel */}
        <div style={{
          flex: 1,
          background: 'white',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <h2 style={{ margin: '0 0 12px 0', fontSize: '18px', color: '#333' }}>💬 Chat with AI</h2>
          <Chat />
        </div>

        {/* Admin Panel */}
        <div style={{
          width: '380px',
          background: 'white',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          overflowY: 'auto'
        }}>
          <h2 style={{ margin: '0 0 12px 0', fontSize: '18px', color: '#333' }}>⚙️ Admin Panel</h2>
          <AdminUpload />
        </div>
      </div>
    </div>
  )
}
