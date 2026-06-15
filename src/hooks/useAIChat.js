import { useState } from 'react'
import { aiApi } from '../api/client.js'

export function useAIChat() {
  const [messages, setMessages] = useState([{
    role: 'assistant',
    text: '👋 Hi! I\'m your AI coding assistant. Ask me anything about your code!',
  }])
  const [isThinking, setIsThinking] = useState(false)

  async function sendMessage(userText, code, lang) {
    if (!userText.trim()) return
    setMessages(prev => [...prev, { role: 'user', text: userText }])
    setIsThinking(true)
    try {
      const data = await aiApi.chat(userText, code, lang)
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply }])
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: `⚠ ${err.message}`, isError: true }])
    }
    setIsThinking(false)
  }

  function clearChat() {
    setMessages([{ role: 'assistant', text: '👋 Chat cleared! Ask me anything about your code.' }])
  }

  return { messages, sendMessage, isThinking, clearChat }
}
