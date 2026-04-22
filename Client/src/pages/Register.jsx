import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const [form,setForm]=useState({username:'',email:'',password:''})
  const navigate=useNavigate();
  function handleChange(e){
  setForm({...form ,[e.target.name]:e.target.value})

}
function handleSubmit(){
  navigate("/login")
}

 return (
    <>
    <div className='h-screen w-screen bg-[#1f1f1f] text-[#e5e5e5] flex items-center justify-center'>
        <div className=" bg-[#2a2a2a] border border-[#3a3a3a] rounded-2xl p-8 w-[380px] shadow-lg">

           <div className='mb-6'>
              <h1 className="text-2xl font-semibold flex items-center gap-2">
                 <span className="w-5 h-5 inline-block mb-2.5"><i className='ri-chat-3-line'/></span>
                 
              Chatter
             </h1>               
               <p className="text-[#a1a1aa] text-sm mt-1">
            Create a new account
          </p>
           </div>

           <div className="mb-4">
          <label className="text-sm text-[#a1a1aa] block mb-1">
            Name
          </label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="enter your name"
            className="w-full px-4 py-2 rounded-lg bg-[#2f2f2f] border border-[#3a3a3a] text-[#e5e5e5] placeholder-[#71717a] outline-none focus:border-[#8b5cf6]"
          />
        </div>

           <div className="mb-4">
          <label className="text-sm text-[#a1a1aa] block mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="enter your email"
            className="w-full px-4 py-2 rounded-lg bg-[#2f2f2f] border border-[#3a3a3a] text-[#e5e5e5] placeholder-[#71717a] outline-none focus:border-[#8b5cf6]"
          />
        </div>

           <div className="mb-6">
          <label className="text-sm text-[#a1a1aa] block mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="enter password"
            className="w-full px-4 py-2 rounded-lg bg-[#2f2f2f] border border-[#3a3a3a] text-[#e5e5e5] placeholder-[#71717a] outline-none focus:border-[#8b5cf6]"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-2 rounded-lg bg-[#3a3a3a] hover:bg-[#4a4a4a] transition"
        >
           Create Account
        </button>

        

        </div>
    </div>
    </>
  )
}

export default Register