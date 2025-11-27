import { makeAutoObservable, runInAction } from 'mobx'
import * as api from '../api'

class ChatStore {
  conversationId = 'default'
  messages = []
  loading = false

  constructor(){
    makeAutoObservable(this)
  }

  async loadHistory(){
    this.loading = true
    try{
      const res = await api.getHistory(this.conversationId)
      runInAction(()=>{ this.messages = res.messages || [] })
    }finally{ this.loading = false }
  }

  async send(message){
    this.loading = true
    try{
      const res = await api.sendMessage(this.conversationId, message)
      await this.loadHistory()
      return res
    }finally{ this.loading = false }
  }
}

export const chatStore = new ChatStore()
