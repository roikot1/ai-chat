'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const YOUTUBE_VIDEO_ID = "-NDjcfW5WRI"

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [question, setQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isMuted, setIsMuted] = useState(true)
  const [playerReady, setPlayerReady] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<any>(null)

  const scrollToChat = () => {
    chatRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    const firstScriptTag = document.getElementsByTagName('script')[0]
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

    ;(window as any).onYouTubeIframeAPIReady = () => {
      playerRef.current = new (window as any).YT.Player('youtube-player', {
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          controls: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: () => setPlayerReady(true),
        },
      })
    }

    return () => {
      if (playerRef.current) playerRef.current.destroy()
    }
  }, [])

  const toggleMute = () => {
    if (!playerRef.current || !playerReady) return
    if (isMuted) {
      playerRef.current.unMute()
      setIsMuted(false)
    } else {
      playerRef.current.mute()
      setIsMuted(true)
    }
  }

  const handleSubmit = async () => {
    if (!question.trim() || isLoading) return
    const userMessage = question.trim()
    setQuestion('')
    setIsLoading(true)
    setError(null)
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: messages }),
      })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.error || 'Ошибка')
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка')
      setMessages(prev => prev.slice(0, -1))
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const exampleQuestions = [
    "Как успокоиться перед важной встречей?",
    "Как лучше поговорить с близким человеком?",
    "С чего начать, если я запутался?",
    "Как не перегружать себя делами?",
    "Какие есть идеи для моего проекта?",
    "Как сделать первый маленький шаг?"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-purple-50/50 to-fuchsia-50/40">
      <section className="px-4 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-8 md:mb-12">
            <div className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden shadow-xl shadow-purple-900/10">
              <div id="youtube-player" className="absolute inset-0 w-full h-full" />
              <button onClick={toggleMute} disabled={!playerReady} className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all hover:bg-white hover:scale-110">
                {isMuted ? (
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
          <div className="text-center space-y-6">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-light text-purple-950 leading-relaxed">
              Привет. Здесь можно спокойно задать вопрос и получить понятный ответ.
            </h1>
            <p className="text-lg md:text-xl text-purple-700/80 max-w-2xl mx-auto">
              Без лишней сложности, без напряжения и без долгих поисков. Просто напишите, что вас волнует.
            </p>
            <Button onClick={scrollToChat} size="lg" className="px-8 py-6 text-lg bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white rounded-full shadow-lg">
              Перейти к чату
            </Button>
            <p className="text-sm text-purple-500/60">Без регистрации. Без сложных настроек.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-purple-950 mb-8 text-center">Как это работает</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {["Нажмите кнопку и перейдите к чату", "Напишите вопрос", "Получите ответ сразу"].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/80 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-400 flex items-center justify-center text-white">{i+1}</div>
                <p className="text-purple-900">{text}</p>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {exampleQuestions.map((q, i) => (
              <button key={i} onClick={() => { setQuestion(q); scrollToChat(); }} className="text-left p-4 bg-white/60 hover:bg-white rounded-xl border border-purple-100 transition-all">
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section ref={chatRef} className="px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-purple-950 mb-4 text-center">Задайте вопрос</h2>
          <p className="text-lg text-purple-700/70 text-center mb-8">Напишите так, как вам удобно.</p>
          <div className="bg-white/80 rounded-3xl shadow-xl p-6 md:p-8">
            {messages.length > 0 && (
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {messages.map((msg, i) => (
                  <div key={i} className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-violet-100 ml-8' : 'bg-fuchsia-50 mr-8 border border-purple-100'}`}>
                    <p className="text-purple-900 whitespace-pre-wrap">{msg.content}</p>
                  </div>
                ))}
                {isLoading && <div className="p-4 text-purple-600">Пишу ответ...</div>}
              </div>
            )}
            {error && <p className="text-red-600 mb-4">{error}</p>}
            <Textarea value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={handleKeyDown} placeholder="Напишите ваш вопрос..." className="min-h-24 border-purple-100 rounded-2xl" />
            <Button onClick={handleSubmit} disabled={!question.trim() || isLoading} className="w-full py-6 mt-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-2xl">
              {isLoading ? 'Думаю...' : 'Отправить вопрос'}
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-purple-600/60 text-sm">Сделано с заботой ✨</footer>
    </div>
  )
}
