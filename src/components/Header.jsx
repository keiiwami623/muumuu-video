import React from 'react'
import { Sparkles, Video } from 'lucide-react'

const Header = () => {
  return (
    <header className="safe-area bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="px-4 py-3">
        <div className="flex items-center justify-center space-x-2">
          <div className="flex items-center space-x-1">
            <Video className="w-6 h-6" />
            <Sparkles className="w-4 h-4 text-yellow-300" />
          </div>
          <h1 className="text-lg font-bold">muumuu video</h1>
        </div>
        <p className="text-center text-sm text-indigo-100 mt-1">
          画像から動画を作成
        </p>
      </div>
    </header>
  )
}

export default Header