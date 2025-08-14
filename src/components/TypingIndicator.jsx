import React from 'react'
import { Bot } from 'lucide-react'

const TypingIndicator = () => {
  return (
    <div className="fade-in flex justify-start">
      <div className="flex items-start space-x-2 max-w-[80%]">
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-indigo-100 text-indigo-600">
          <Bot className="w-4 h-4" />
        </div>
        
        <div className="chat-bubble rounded-lg px-4 py-3 bg-white text-gray-800 shadow-sm border border-gray-200">
          <div className="typing-indicator">
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TypingIndicator