import { useEffect, useRef, useState } from 'react'

const suggestions = [
  'What does Lukholo do at Axxess?',
  'Tell me about OpsAssist.',
  'What programming languages does he know?',
  'What did he study?',
]

export default function Chatbot() {
  const [open, setOpen] = useState(false)

  const [messages, setMessages] = useState([
    {
      role: 'model',
      text: "Hi — I'm TARS, Lukholo's portfolio assistant. Ask me about Lukholo's experience, projects, skills, education, or certifications.",
    },
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return

    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })

    window.setTimeout(() => {
      inputRef.current?.focus()
    }, 100)
  }, [messages, open])

  const sendMessage = async (text = input) => {
    const message = text.trim()

    if (!message || loading) return

    const userMessage = {
      role: 'user',
      text: message,
    }

    const previousMessages = messages

    setMessages((current) => [
      ...current,
      userMessage,
    ])

    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          history: previousMessages.slice(-10),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data?.error ||
            'The assistant could not respond.'
        )
      }

      setMessages((current) => [
        ...current,
        {
          role: 'model',
          text: data.reply,
        },
      ])
    } catch (error) {
      console.error(error)

      setMessages((current) => [
        ...current,
        {
          role: 'model',
          text:
            'TARS has run into an error. Please try again in a moment. If the issue persists then... hectic!',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">

      {/* Chat window */}
      {open && (
        <div className="absolute bottom-16 sm:bottom-20 right-0 w-[calc(100vw-2rem)] sm:w-[380px] max-w-[380px] h-[min(600px,calc(100vh-6rem))] bg-ink-deep border border-slate-dim rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden">

          {/* Header */}
          <div className="shrink-0 border-b border-slate-dim px-4 py-3 flex items-center justify-between bg-ink-deep">

            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper">
                TARS
              </p>

              <p className="font-mono text-xs text-paper mt-1">
                Portfolio Assistant
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="font-mono text-xs text-slate hover:text-amber transition-colors px-2 py-1"
            >
              ×
            </button>

          </div>

          {/* Messages */}
          <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-4 py-4 space-y-3">

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${
                  message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >

                <div
                  className={`max-w-[88%] px-3 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    message.role === 'user'
                      ? 'bg-copper text-ink'
                      : 'bg-slate-dim/40 text-paper border border-slate-dim'
                  }`}
                >
                  {message.text}
                </div>

              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-dim/40 border border-slate-dim text-slate px-3 py-2.5 font-mono text-xs">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="shrink-0 px-3 sm:px-4 pb-3">

              <p className="font-mono text-[9px] uppercase tracking-wider text-slate mb-2">
                Try asking
              </p>

              <div className="flex flex-wrap gap-2">

                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="font-mono text-[9px] text-slate border border-slate-dim px-2 py-1.5 hover:border-copper hover:text-copper transition-colors text-left"
                  >
                    {suggestion}
                  </button>
                ))}

              </div>

            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 border-t border-slate-dim p-3 bg-ink-deep"
          >

            <div className="flex items-end gap-2">

              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={handleKeyDown}
                placeholder="Ask about Lukholo..."
                rows={1}
                maxLength={1200}
                disabled={loading}
                className="flex-1 min-w-0 resize-none bg-ink border border-slate-dim text-paper placeholder:text-slate/60 px-3 py-2.5 text-sm outline-none focus:border-copper transition-colors"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="shrink-0 font-mono text-[10px] uppercase tracking-wider bg-copper text-ink px-3 py-2.5 hover:bg-amber disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Send
              </button>

            </div>

            <p className="font-mono text-[8px] text-slate/60 mt-2">
              Ask questions about his experience, projects, skills, education or certifications.
            </p>

          </form>

        </div>
      )}

      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={
          open
            ? 'Close portfolio assistant'
            : 'Open portfolio assistant'
        }
        aria-expanded={open}
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center shadow-[0_0_20px_rgba(201,123,74,0.2)] transition-all ${
          open
            ? 'border-amber bg-amber text-ink'
            : 'border-copper bg-ink-deep text-copper hover:border-amber hover:text-amber'
        }`}
      >
        {open ? (
          <span className="font-mono text-lg">
            ×
          </span>
        ) : (
          <span className="font-mono text-[11px]">
            Ask
          </span>
        )}
      </button>

    </div>
  )
}
