import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import assets from '../assets/assets'

const ProfilePage = () => {
  const navigate = useNavigate()
  const [preview, setPreview] = useState(assets.profile_martin)

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  return (
    <main className='grid min-h-screen place-items-center px-4 py-10 text-white'>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          navigate('/')
        }}
        className='grid w-full max-w-3xl gap-8 border border-white/10 bg-[#10182e]/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:rounded-2xl md:grid-cols-[1fr_220px]'
      >
        <section>
          <h1 className='text-2xl font-semibold'>Profile details</h1>
          <p className='mt-1 text-sm text-slate-400'>Update your display information.</p>

          <label className='mt-6 flex cursor-pointer items-center gap-4'>
            <img src={preview || assets.avatar_icon} alt="Profile preview" className='h-14 w-14 rounded-full object-cover' />
            <input type='file' accept='image/*' onChange={handleImageChange} className='hidden' />
            <span className='text-sm font-medium text-violet-300'>Upload profile image</span>
          </label>

          <div className='mt-6 space-y-4'>
            <input type='text' defaultValue='Martin Johnson' placeholder='Full name' className='w-full rounded-lg bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-slate-400' />
            <textarea defaultValue='Hi Everyone, I am Using QuickChat' placeholder='Bio' rows='5' className='w-full resize-none rounded-lg bg-white/10 px-4 py-3 text-sm leading-6 outline-none placeholder:text-slate-400'></textarea>
          </div>

          <div className='mt-6 flex gap-3'>
            <button type='submit' className='rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold transition hover:bg-violet-400'>Save profile</button>
            <button type='button' onClick={() => navigate('/')} className='rounded-full bg-white/10 px-6 py-3 text-sm font-semibold transition hover:bg-white/15'>Cancel</button>
          </div>
        </section>

        <aside className='flex items-center justify-center'>
          <img src={assets.logo_icon} alt="QuickChat" className='hidden h-28 w-28 md:block' />
        </aside>
      </form>
    </main>
  )
}

export default ProfilePage
