import React, { useState,useEffect } from 'react'
import getInitials from '../utils/getInitials'
import MessageBubble from './MessageBubble'
import ChatInput from './chatInput'




const MOCK_MESSAGE=[
    {_id:"1",
     content:"hey sup?",
     sender:{_id:"me",name:'You'},
     createdAt:new Date()

},
 {_id:"2",
     content:"nothing you?",
     sender:{_id:"2",name:'Sam'},
     createdAt:new Date()

}, {_id:"3",
     content:"cleaning?",
     sender:{_id:"2",name:'Jack'},
     createdAt:new Date()

}, {_id:"4",
     content:"really?",
     sender:{_id:"me",name:'You'},
     createdAt:new Date()

}]

const MY_ID="me"




const ChatWindow = ({room}) => {

const[messages,setMessages]=useState(MOCK_MESSAGE)
    useEffect(()=>{
        const box=document.getElementById('message-box')
        if(box){
            box.scrollTop=box.scrollHeight
        }
    }
,[messages])


function handleSend(content){
    const newMessage={
        _id:Date.now().toString(),
        sender:{_id:MY_ID ,name:'You'},
        content,
        createdAt:new Date()
    }
    setMessages([...messages,newMessage])
    
}

if(!room){
    return (
    <div className='p-3 text-center flex justify-center items-center h-screen flex-1 mr-auto ml-auto'>
        <i className='ri-chat-3-line p-1 m-1 text-4xl opacity-20 flex-col '></i>
        < p className='text-[#71717a] text-sm'>Select a room to start chatting</p>
        
    </div>
    )
}
  return (
  
    <div className='flex-1 flex flex-col min-h-0'> 
   
 {/* header div */}
    <div className='px-4 py-3 border-b border-[#3a3a3a] flex items-center justify-between flex-shrink-0'>
     <div className='flex items-center gap-3'>
        <div className='h-8 w-8 rounded-lg bg-[#3b1f6e] text-[#c4b5fd] flex items-center justify-center text-sm font-semibold hover:cursor-pointer'>
            {getInitials(room.name)}
        </div>
           <div className='hover:cursor-default'>
           <p className='text-sm font-medium text-[#e5e5e5]'>{room.name}</p>
           <p className='text-xs text-[#71717a]'>{room.members?.length ?? 0 } members</p>
           </div>
     </div>

     <div className='flex gap-1'>
        <button className='w-8 h-8 rounded-lg flex items-center justify-center text-[#71717a] hover:bg-[#2a2a2a] hover:text-[#e5e5e5] transition-colors'><i className='ri-search-line' /></button>
        <button className='w-8 h-8 rounded-lg flex items-center justify-center text-[#71717a] hover:bg-[#2a2a2a] hover:text-[#e5e5e5] transition-colors'><i className='ri-more-2-line'/></button>
    
     </div>

    </div>

{/* message bubble part */}
    <div  id='message-box' className='flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4 min-h-0'>
        {messages.map((msg)=>(
            <MessageBubble
            key={msg._id}
            message={msg}
            isOwn={msg.sender._id===MY_ID}
            />
        ))}

    </div>
  
{/* chat input part */}
<ChatInput
onSend={handleSend}
placeholder={`Message ${room.name}`}


/>
    </div>
  )
}

export default ChatWindow