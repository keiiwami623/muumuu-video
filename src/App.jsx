import React, { useState, useRef, useEffect } from 'react'
import ChatInterface from './components/ChatInterface'
import Header from './components/Header'

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: '👋 こんにちは！画像をアップロードして、どんな動画を作りたいか教えてください。',
      timestamp: new Date()
    }
  ])

  const [isLoading, setIsLoading] = useState(false)

  const addMessage = (message) => {
    setMessages(prev => [...prev, { ...message, id: Date.now() }])
  }

  const handleImageUpload = (file) => {
    const imageUrl = URL.createObjectURL(file)
    addMessage({
      type: 'user',
      content: '画像をアップロードしました',
      image: imageUrl,
      timestamp: new Date()
    })
  }

  const handleSendMessage = async (text) => {
    addMessage({
      type: 'user',
      content: text,
      timestamp: new Date()
    })

    // AIの返答をシミュレート
    setIsLoading(true)
    
    setTimeout(() => {
      addMessage({
        type: 'bot',
        content: '素晴らしいアイデアですね！動画を生成しています... 🎬✨',
        timestamp: new Date()
      })
      setIsLoading(false)
      
      // 動画生成のシミュレート
      setTimeout(() => {
        setIsLoading(true)
        setTimeout(() => {
          addMessage({
            type: 'bot',
            content: '動画の生成が完了しました！',
            video: '/demo-video.mp4',
            timestamp: new Date()
          })
          setIsLoading(false)
        }, 3000)
      }, 1000)
    }, 1500)
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />
      <ChatInterface 
        messages={messages}
        isLoading={isLoading}
        onImageUpload={handleImageUpload}
        onSendMessage={handleSendMessage}
      />
    </div>
  )
}

export default App