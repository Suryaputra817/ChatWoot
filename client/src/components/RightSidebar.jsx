import assets, { imagesDummyData } from '../assets/assets'

const RightSidebar = ({ selectedChat }) => {
  if (!selectedChat) return null

  return (
    <aside className='hidden h-full overflow-y-auto bg-[#10182e]/70 p-5 text-white lg:block'>
      <div className='flex flex-col items-center border-b border-white/10 pb-6 text-center'>
        <img src={selectedChat.profilePic || assets.avatar_icon} alt={selectedChat.fullName} className='h-24 w-24 rounded-full object-cover' />
        <h2 className='mt-4 text-lg font-semibold'>{selectedChat.fullName}</h2>
        <p className='mt-2 text-sm leading-6 text-slate-300'>{selectedChat.bio}</p>
      </div>

      <div className='py-6'>
        <div className='mb-3 flex items-center justify-between'>
          <h3 className='text-sm font-semibold'>Media</h3>
          <span className='text-xs text-slate-400'>{imagesDummyData.length} files</span>
        </div>
        <div className='grid grid-cols-2 gap-2'>
          {imagesDummyData.map((image, index) => (
            <button type='button' key={`${image}-${index}`} className='aspect-square overflow-hidden rounded-lg bg-white/10'>
              <img src={image} alt={`Shared media ${index + 1}`} className='h-full w-full object-cover transition duration-200 hover:scale-105' />
            </button>
          ))}
        </div>
      </div>

      <button type='button' className='mt-2 w-full rounded-full bg-violet-500 px-4 py-3 text-sm font-semibold transition hover:bg-violet-400'>
        Logout
      </button>
    </aside>
  )
}

export default RightSidebar
