import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import ChatContainer from '../components/ChatContainer'
import RightSidebar from '../components/RightSidebar'

const HomePage = () => {
  const [selectedChat, setSelectedChat] = useState(null)

  return (
    <main className='h-screen w-full p-0 text-white sm:px-[5%] sm:py-[4%] xl:px-[12%]'>
      <div className={`h-full overflow-hidden border border-white/10 bg-[#070d1f]/70 shadow-2xl shadow-black/30 backdrop-blur-xl sm:rounded-2xl md:grid ${selectedChat ? 'md:grid-cols-[290px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)_290px] xl:grid-cols-[320px_minmax(0,1fr)_320px]' : 'md:grid-cols-[320px_minmax(0,1fr)]'}`} >
        <Sidebar selectedChat={selectedChat} setSelectedChat={setSelectedChat} />
        <ChatContainer selectedChat={selectedChat} setSelectedChat={setSelectedChat} />
        <RightSidebar selectedChat={selectedChat} />
      </div>
    </main>
  )
}

export default HomePage
