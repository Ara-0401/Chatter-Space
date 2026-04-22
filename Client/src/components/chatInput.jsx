import React, {  useState } from 'react'

const ChatInput = ({onSend,placeholder}) => {
    const[text,setText]=useState('')

    

      const handleChange = (e) => {
    setText(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
  }

    const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

    const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(trimmed)
    setText('')
   
  }

   return (
    <div className='px-4 py-3 border-t border-[#3a3a3a]'>
      <div className='flex items-end gap-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-2xl px-4 py-2.5'>
        
        {/* Attach button */}
        <button className='text-[#71717a] hover:text-[#e5e5e5] transition-colors mb-0.5 flex-shrink-0'>
          <i className='ri-attachment-2 text-lg' />
        </button>

        {/* Textarea */}
        <textarea
        
          rows={1}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKey}
          placeholder={placeholder}
          className='flex-1 bg-transparent outline-none resize-none text-sm text-[#e5e5e5]
            placeholder-[#71717a] leading-relaxed max-h-[120px] mb-1'
        />

        {/* Emoji button */}
        <button className='text-[#71717a] hover:text-[#e5e5e5] transition-colors mb-0.5 flex-shrink-0'>
          <i className='ri-emoji-sticker-line text-lg' />
        </button>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className='mb-0.5 flex-shrink-0 w-8 h-8 rounded-xl bg-[#8b5cf6] hover:bg-[#7c3aed]
            disabled:opacity-40 disabled:cursor-not-allowed transition-colors
            flex items-center justify-center'
        >
          <i className='ri-send-plane-fill text-white text-sm' />
        </button>

      </div>
    </div>
  )
}

export default ChatInput