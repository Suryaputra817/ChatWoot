import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import assets from '../assets/assets'

const LoginPage = () => {
  const [isSignup, setIsSignup] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/')
  }

  return (
    <main className='grid min-h-screen place-items-center px-4 py-10 text-white'>
      <div className='grid w-full max-w-5xl gap-8 md:grid-cols-[1fr_420px] md:items-center'>
        <section className='text-center md:text-left'>
          <img src={assets.logo_big} alt="QuickChat" className='mx-auto max-h-24 md:mx-0' />
          <h1 className='mt-8 text-4xl font-semibold leading-tight sm:text-5xl'>Chat that keeps everyone close.</h1>
          <p className='mt-4 max-w-xl text-sm leading-6 text-slate-300'>
            Sign in to continue your conversations, share images, and keep your profile fresh.
          </p>
        </section>

        <form onSubmit={handleSubmit} className='border border-white/10 bg-[#10182e]/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:rounded-2xl'>
          <h2 className='text-2xl font-semibold'>{isSignup ? 'Create account' : 'Welcome back'}</h2>
          <p className='mt-1 text-sm text-slate-400'>{isSignup ? 'Start using QuickChat today.' : 'Login to your QuickChat account.'}</p>

          <div className='mt-6 space-y-4'>
            {isSignup && (
              <input type='text' placeholder='Full name' className='w-full rounded-lg bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-slate-400' />
            )}
            <input type='email' placeholder='Email address' className='w-full rounded-lg bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-slate-400' />
            <input type='password' placeholder='Password' className='w-full rounded-lg bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-slate-400' />
          </div>

          {isSignup && (
            <label className='mt-5 flex items-start gap-3 text-xs leading-5 text-slate-300'>
              <input type='checkbox' className='mt-1 accent-violet-500' required />
              <span>I agree to the terms of use and privacy policy.</span>
            </label>
          )}

          <button type='submit' className='mt-6 w-full rounded-full bg-violet-500 px-4 py-3 text-sm font-semibold transition hover:bg-violet-400'>
            {isSignup ? 'Create account' : 'Login'}
          </button>

          <p className='mt-5 text-center text-sm text-slate-400'>
            {isSignup ? 'Already have an account?' : 'New to QuickChat?'}
            <button type='button' onClick={() => setIsSignup((value) => !value)} className='ml-2 font-semibold text-violet-300'>
              {isSignup ? 'Login' : 'Sign up'}
            </button>
          </p>

          <Link to='/' className='mt-4 block text-center text-xs text-slate-500'>Continue as guest</Link>
        </form>
      </div>
    </main>
  )
}

export default LoginPage
