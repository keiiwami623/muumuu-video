import React from 'react'
import { Bot, User, Play, Download } from 'lucide-react'

const MessageBubble = ({ message }) => {
  const isBot = message.type === 'bot'

  return (
    <div className={`fade-in flex ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex items-start space-x-2 max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse space-x-reverse'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isBot ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 text-gray-600'
        }`}>
          {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
        </div>

        {/* Message bubble */}
        <div className={`chat-bubble rounded-lg px-4 py-2 ${
          isBot 
            ? 'bg-white text-gray-800 shadow-sm border border-gray-200' 
            : 'bg-indigo-600 text-white'
        }`}>
          {message.image && (
            <div className="mb-2">
              <img 
                src={message.image} 
                alt="Uploaded" 
                className="rounded-lg max-w-full h-auto max-h-48 object-cover"
              />
            </div>
          )}
          
          {message.video && (
            <div className="mb-2">
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 text-sm">生成された動画</p>
                  <button className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>ダウンロード</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <p className="text-sm leading-relaxed">{message.content}</p>
          
          <div className={`text-xs mt-1 ${isBot ? 'text-gray-400' : 'text-indigo-200'}`}>
            {message.timestamp.toLocaleTimeString('ja-JP', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessageBubble