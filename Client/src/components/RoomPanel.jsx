import React, { useState } from 'react'
import RoomCard from "./RoomCard"
import ChatWindow from './ChatWindow'

const mock_rooms=[
  {_id:"design",
    name:"Design Room",
    lastMessage:"gotta go!",
    unreadCount:0,
    updatedAt:new Date()
  },
   {_id:"backend",
    name:"backend Room",
    lastMessage:"yeahhh!",
    unreadCount:3,
    updatedAt:new Date()
  },
   {_id:"frontend",
    name:"frontend Room",
    lastMessage:"okayyy!",
    unreadCount:2,
    updatedAt:new Date()
  }

]

const RoomPanel = () => {

  const[rooms,setRooms]=useState(mock_rooms)
  const[showModal,setShowModal]=useState(false)
  const[activeRoomId,setActiveRoomId]=useState(null)
  const[search,setSearch]=useState("")
  const[newRoomName,setNewRoomName]=useState("")


  const filteredRoom=rooms.filter(room=>room.name.toLowerCase().includes(search.toLowerCase()))
  
  function handleCreate(){
    const name=newRoomName.trim().replace(/\s+/g,"-").toLowerCase()
    if(!name) return
    const newRoom={
      _id:Date.now().toString(),
      name,
      lastMessage:'',
      unreadCount:0,
      updatedAt:new Date(),

    }
    setRooms([newRoom,...rooms])
    setActiveRoomId(newRoom._id)
    setNewRoomName('')
    setShowModal(false)
  }


  return (
    <div  className='flex h-screen'>
   <div className='w-[230px] bg-[#202020] border-r border-[#3a3a3a] flex flex-col'>        
       <div className='  px-3 pt-4 pb-3 border-b border-[#3a3a3a] '>
            <h2 className='text-sm mb-2.5 text-[#e5e5e5] font-semibold'>Rooms</h2>
            <div className='flex items-center gap-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-2.5 py-1.5'> 
                <i className='ri-search-line text-[#71717a] text-sm'/>
                <input
                  type='text'
                  value={search}
                  onChange={(e)=>setSearch(e.target.value)}
                  placeholder='Search...'
                  className='bg-transparent outline-none text-sm text[#e5e5e5] placeholder-[#71717a] w-full'
                />
            </div>
           </div>

           <div  className='flex-1 overflow-y-auto py-2 px-2  border-[#3a3a3a] '>
             {filteredRoom.map((room )=>{
              return (
             
                 <RoomCard
                
                 key={room._id}
                 room={room}
                 active={activeRoomId===room._id}
                 onClick={()=>setActiveRoomId(room._id)}
                 />
             
              )
             
             })}
           </div>

           <button className='mt-auto flex  font-semibold items-cente
           r justify-center w-max mr-auto ml-auto mb-3 p-1.5 rounded-xl bg-[#c4b5fd] '
           onClick={()=>setShowModal(true)}
            >
            <i className='ri-add-line p-0.5 font-bold'/>Create Room
           </button>
            
             {showModal && 
            <div className=' flex items-center justify-center fixed inset-0 bg-black/50 
            ' onClick={()=>setShowModal(false)}>
            
             <div className=' bg-[#2a2a2a] border-border-[#3a3a3a] rounded-2xl p-6  w-[300px] '
             onClick={e => e.stopPropagation()}>
               <div className='flex items-center justify-between mb-5'>
                <h3 className='text-sm font-semibold text-[#e5e5e5] transition-colors'>Create a room</h3>

              <button className=' text[#71717a] hover:text-[#e5e5e5] transition-colors'
                            onClick={()=>setShowModal(false)}>
                                 <i className="ri-close-line text-lg" />
                            </button>
                 </div>

                  <div className='flex items-center gap-2 bg-[#1f1f1f] border border-[#3a3a3a] rounded-xl px-3 py-2.5 mb-5 focus-within:border-[#8b5cf6] transition-colors'>
                            <span className='text-[#71717a] text-sm'>#</span>
                           < input
                           type='text'
                           value={newRoomName}
                           onChange={e=>setNewRoomName(e.target.value)}
                           onKeyDown={e=>e.key==='Enter' && handleCreate()}
                           placeholder='e.g project-alpha'
                           autoFocus
                           className=' flex-1 bg-transparent outline-none text-sm text-[#e5e5e5] placeholder-[#71717a]'
                           />
                        </div>
                         <div className="flex gap-2">
                               <button
                                 onClick={() => setShowModal(false)}
                                 className="flex-1 py-2 rounded-xl border border-[#3a3a3a] text-sm text-[#a1a1aa] hover:bg-[#3a3a3a] transition-colors"
                                 >
                                  Cancel
                               </button>
                               <button
                                  onClick={handleCreate}
                                  disabled={!newRoomName.trim()}
                                 className="flex-1 py-2 rounded-xl bg-[#8b5cf6] hover:bg-[#7c3aed] disabled:opacity-40 text-white text-sm font-medium transition-colors"
                                 >
                                      Create
                                  </button>
                           </div>
                



             </div>
             
             

            </div>
            }

        </div>

      <ChatWindow room={rooms.find(r=>r._id===activeRoomId)??null} />
       
    
    </div>
  )
}

export default RoomPanel