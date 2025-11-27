import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export async function sendMessage(conversationId, message){
  const resp = await axios.post(`${API_BASE}/chat`, { conversationId, message });
  return resp.data;
}

export async function getHistory(conversationId){
  const resp = await axios.get(`${API_BASE}/chat/history`, { params: { conversationId } });
  return resp.data;
}

export async function uploadDoc(formData){
  const resp = await axios.post(`${API_BASE}/admin/upload`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return resp.data;
}
