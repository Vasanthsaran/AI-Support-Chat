import React, { useState } from 'react'
import { uploadDoc } from '../api'

export default function AdminUpload(){
  const [content, setContent] = useState('')
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState('')

  async function submit(e){
    e.preventDefault()
    if (!content && !file) {
      setStatus('❌ Please enter text or select a file')
      return
    }

    const fd = new FormData()
    if(file) {
      fd.append('file', file)
      fd.append('title', file.name)
    } else if(content) {
      fd.append('content', content)
      fd.append('title', 'Text Upload')
    }

    setIsLoading(true)
    setStatus('📤 Uploading...')
    try{
      const res = await uploadDoc(fd)
      if(res.ok) {
        setStatus('✅ ' + (res.message || 'Document uploaded successfully!'))
        setContent('')
        setFile(null)
        setFileName('')
        setTimeout(() => setStatus(''), 3000)
      } else {
        setStatus('❌ Upload failed: ' + (res.error || 'Unknown error'))
      }
    }catch(err){
      console.error(err)
      setStatus('❌ Upload failed: ' + (err.response?.data?.error || err.message || 'Network error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:12}}>
      <div>
        <label style={{fontWeight:'bold', fontSize:'14px'}}>📝 Paste FAQ/Document Text</label>
        <textarea 
          value={content} 
          onChange={e=>setContent(e.target.value)} 
          rows={6}
          placeholder="Enter company FAQs or documentation here..."
          style={{width:'100%', padding:'8px', borderRadius:'4px', border:'1px solid #ddd', fontFamily:'monospace', fontSize:'12px', boxSizing:'border-box'}}
        />
      </div>
      <div style={{textAlign:'center', color:'#999', fontSize:'12px'}}>— OR —</div>
      <div>
        <label style={{fontWeight:'bold', fontSize:'14px'}}>📄 Upload .txt File</label>
        <input 
          type="file" 
          accept=".txt,.pdf,.md" 
          onChange={e=>{
            setFile(e.target.files[0])
            setFileName(e.target.files[0]?.name || '')
          }} 
          style={{padding:'8px', border:'1px solid #ddd', borderRadius:'4px', width:'100%', boxSizing:'border-box'}}
        />
        {fileName && <div style={{fontSize:'12px', color:'#666', marginTop:'4px'}}>📦 {fileName}</div>}
      </div>
      <button 
        type="submit" 
        disabled={isLoading}
        style={{
          padding:'10px 16px',
          background:isLoading ? '#ccc' : '#007bff',
          color:'white',
          border:'none',
          borderRadius:'4px',
          cursor:isLoading ? 'not-allowed' : 'pointer',
          fontWeight:'bold',
          fontSize:'14px'
        }}
      >
        {isLoading ? '⏳ Uploading...' : '🚀 Upload Document'}
      </button>
      {status && <div style={{
        padding:'10px',
        marginTop:'8px',
        borderRadius:'4px',
        background: status.includes('✅') ? '#d4edda' : (status.includes('📤') ? '#e7f3ff' : '#f8d7da'),
        color: status.includes('✅') ? '#155724' : (status.includes('📤') ? '#0066cc' : '#721c24'),
        fontSize:'13px',
        border: status.includes('✅') ? '1px solid #c3e6cb' : (status.includes('📤') ? '1px solid #b3d9ff' : '1px solid #f5c6cb')
      }}>{status}</div>}
    </form>
  )
}
