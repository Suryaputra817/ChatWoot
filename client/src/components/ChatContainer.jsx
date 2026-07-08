import { useMemo, useRef, useState } from 'react'
import assets, { messagesDummyData } from '../assets/assets'

const currentUserId = '680f5116f10f3cd28382ed02'

const formatTime = (dateString) => {
  return new Intl.DateTimeFormat('en', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateString))
}

const ChatContainer = ({ selectedChat, setSelectedChat }) => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState(messagesDummyData)
  const fileInputRef = useRef(null)

  const visibleMessages = useMemo(() => {
    if (!selectedChat) return []
    return messages.filter((chatMessage) => (
      (chatMessage.senderId === currentUserId && chatMessage.receiverId === selectedChat._id) ||
      (chatMessage.senderId === selectedChat._id && chatMessage.receiverId === currentUserId)
    ))
  }, [messages, selectedChat])

  const sendMessage = (event) => {
    event.preventDefault()
    const trimmedMessage = message.trim()
    if (!trimmedMessage || !selectedChat) return

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        _id: crypto.randomUUID(),
        senderId: currentUserId,
        receiverId: selectedChat._id,
        text: trimmedMessage,
        seen: false,
        createdAt: new Date().toISOString(),
      },
    ])
    setMessage('')
  }

  const sendImage = (event) => {
    const file = event.target.files?.[0]
    if (!file || !selectedChat) return

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        _id: crypto.randomUUID(),
        senderId: currentUserId,
        receiverId: selectedChat._id,
        image: URL.createObjectURL(file),
        seen: false,
        createdAt: new Date().toISOString(),
      },
    ])
    event.target.value = ''
  }

  if (!selectedChat) {
    return (
      <section className='hidden h-full flex-col items-center justify-center bg-[#0b1224]/40 px-6 text-center text-white md:flex'>
        <img src={assets.logo_icon} alt="QuickChat" className='mb-5 h-16 w-16' />
        <h1 className='text-2xl font-semibold'>QuickChat</h1>
        <p className='mt-2 max-w-sm text-sm leading-6 text-slate-300'>
          Select a conversation to start messaging.
        </p>
      </section>
    )
  }

  return (
    <section className='flex h-full min-h-0 flex-col bg-[#0b1224]/40 text-white'>
      <header className='flex min-h-16 items-center gap-3 border-b border-white/10 px-4 py-3'>
        <button
          type='button'
          onClick={() => setSelectedChat(null)}
          className='grid h-9 w-9 place-items-center rounded-full bg-white/10 md:hidden'
          aria-label='Back to chats'
        >
          <img src={assets.arrow_icon} alt="" className='h-4 rotate-180' />
        </button>
        <img src={selectedChat.profilePic || assets.avatar_icon} alt={selectedChat.fullName} className='h-10 w-10 rounded-full object-cover' />
        <div className='min-w-0 flex-1'>
          <div className='flex items-center gap-2'>
            <h2 className='truncate text-base font-semibold'>{selectedChat.fullName}</h2>
            <span className='h-2 w-2 rounded-full bg-emerald-400'></span>
          </div>
          <p className='truncate text-xs text-slate-400'>{selectedChat.bio}</p>
        </div>
      </header>

      <div className='flex-1 space-y-5 overflow-y-auto px-4 py-6'>
        {visibleMessages.map((chatMessage) => {
          const isMine = chatMessage.senderId === currentUserId
          return (
            <div key={chatMessage._id} className={`flex gap-2 ${isMine ? 'justify-end' : 'justify-start'}`}>
              {!isMine && (
                <img src={selectedChat.profilePic || assets.avatar_icon} alt="" className='mt-auto h-7 w-7 rounded-full object-cover' />
              )}
              <div className={`max-w-[76%] ${isMine ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                {chatMessage.image ? (
                  <img src={chatMessage.image} alt="Shared media" className='max-h-56 rounded-lg object-cover' />
                ) : (
                  <p className={`rounded-2xl px-4 py-2 text-sm leading-6 ${isMine ? 'rounded-br-sm bg-violet-500 text-white' : 'rounded-bl-sm bg-white/10 text-slate-100'}`}>
                    {chatMessage.text}
                  </p>
                )}
                <span className='text-[11px] text-slate-500'>{formatTime(chatMessage.createdAt)}</span>
              </div>
            </div>
          )
        })}
      </div>

      <form onSubmit={sendMessage} className='flex items-center gap-3 border-t border-white/10 px-4 py-3'>
        <input
          type='text'
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder='Send a message'
          className='min-w-0 flex-1 rounded-full bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400'
        />
        <input ref={fileInputRef} type='file' accept='image/*' onChange={sendImage} className='hidden' />
        <button
          type='button'
          onClick={() => fileInputRef.current?.click()}
          className='grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/15'
          aria-label='Attach image'
        >
          <img src={assets.gallery_icon} alt="" className='h-5 w-5' />
        </button>
        <button type='submit' className='grid h-11 w-11 place-items-center rounded-full bg-violet-500 transition hover:bg-violet-400' aria-label='Send message'>
          <img src={assets.send_button} alt="" className='h-5 w-5' />
        </button>
      </form>
    </section>
  )
}

export default ChatContainer
