import { useMemo, useState } from 'react'
import assets, { userDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Sidebar = ({ selectedChat, setSelectedChat }) => {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return userDummyData
    return userDummyData.filter((user) => user.fullName.toLowerCase().includes(query))
  }, [search])

  return (
    <aside className={`bg-[#10182e]/70 h-full p-5 overflow-y-auto text-white ${selectedChat ? 'max-md:hidden' : ''}`}>
      <div className='pb-5'>
        <div className='flex justify-between items-center'>
          <img src={assets.logo} alt="Logo" className='max-w-40' />
          <div className="relative py-2 group">
            <img src={assets.menu_icon} alt="Menu" className='max-h-5 cursor-pointer' />
            <div className='absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#282142] border border-gray-600 text-gray-100 hidden group-hover:block'>
              <p onClick={() => navigate('/profile')} className='cursor-pointer text-sm'>Edit Profile</p>
              <hr className='my-2 border-t border-gray-500'></hr>
              <p className='cursor-pointer text-sm'>Logout</p>
            </div>
          </div>
        </div>
        <div className='bg-[#282142] rounded-full flex items-center gap-2 py-3 px-4 mt-5 '>
          <img src={assets.search_icon} alt="Search" className='w-3'/>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className='bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1'
            placeholder='Search users'
          />
        </div>
      </div>
      <div className='flex flex-col gap-1'>
        {filteredUsers.map((user,index)=>(
          <button
            type='button'
            key={user._id}
            onClick={() => setSelectedChat(user)}
            className={`relative flex items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-[#282142]/80 ${selectedChat?._id === user._id ? 'bg-[#282142]' : ''}`}
          >
            <img src={user?.profilePic || assets.avatar_icon} alt={user.fullName} className='w-[42px] aspect-square rounded-full object-cover' />
            <div className='min-w-0 flex-1 leading-5'>
              <p className='truncate text-sm font-medium'>{user.fullName}</p>
              <span className={`text-xs ${index < 3 ? 'text-emerald-300' : 'text-slate-400'}`}>
                {index < 3 ? 'Online' : 'Offline'}
              </span>
            </div>
            {index < 2 && <span className='grid h-5 min-w-5 place-items-center rounded-full bg-violet-500 px-1 text-[10px] font-semibold'>2</span>}
          </button>
        ))}
        {filteredUsers.length === 0 && (
          <p className='px-3 py-8 text-center text-sm text-slate-400'>No users found</p>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
