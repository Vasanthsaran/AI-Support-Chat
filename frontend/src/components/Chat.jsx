import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { chatStore } from '../stores/chatStore'

const Chat = observer(()=>{
  const [text, setText] = useState('')

  useEffect(()=>{ chatStore.loadHistory() }, [])

  const send = async ()=>{
    if(!text.trim()) return
    await chatStore.send(text.trim())
    setText('')
  }

  return (
    <div style={{display:'flex', flexDirection:'column', height:'100%', gap:'12px'}}>
      <div style={{
        flex:1, 
        overflow:'auto', 
        padding:'12px', 
        border:'1px solid #e0e0e0',
        borderRadius:'8px',
        background:'#fafafa'
      }}>
        {chatStore.messages.length === 0 ? (
          <div style={{textAlign:'center', color:'#999', marginTop:'20px'}}>
            💬 No messages yet. Start chatting!
          </div>
        ) : (
          chatStore.messages.map((m, i)=> (
            <div key={i} style={{
              margin:'8px 0',
              padding:'10px 12px',
              borderRadius:'8px',
              background: m.role === 'user' ? '#e3f2fd' : (m.role === 'assistant' ? '#f5f5f5' : '#fff3e0'),
              borderLeft: m.role === 'user' ? '4px solid #2196f3' : (m.role === 'assistant' ? '4px solid #757575' : '4px solid #ff9800'),
              fontSize:'14px',
              lineHeight:'1.5'
            }}>
              <div style={{fontWeight:'bold', marginBottom:'4px', color: m.role === 'user' ? '#1976d2' : (m.role === 'assistant' ? '#424242' : '#f57c00')}}>
                {m.role === 'user' ? '👤 You' : (m.role === 'assistant' ? '🤖 Assistant' : '⚙️ System')}
              </div>
              <div>{m.content}</div>
            </div>
          ))
        )}
      </div>
      <div style={{display:'flex', gap:'8px'}}>
        <input 
          value={text} 
          onChange={e=>setText(e.target.value)} 
          placeholder="Type your message..."
          onKeyDown={e=>{ if(e.key==='Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          style={{
            flex:1,
            padding:'10px 12px',
            border:'1px solid #ddd',
            borderRadius:'6px',
            fontSize:'14px',
            fontFamily:'inherit'
          }}
        />
        <button 
          onClick={send} 
          disabled={chatStore.loading || !text.trim()}
          style={{
            padding:'10px 20px',
            background: chatStore.loading || !text.trim() ? '#ccc' : '#2196f3',
            color:'white',
            border:'none',
            borderRadius:'6px',
            cursor: chatStore.loading || !text.trim() ? 'not-allowed' : 'pointer',
            fontWeight:'bold',
            fontSize:'14px'
          }}
        >
          {chatStore.loading ? '⏳' : '➤'}
        </button>
      </div>
    </div>
  )
})

export default Chat
