import { useState } from "react"
import { ArrowRight, Mail, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { message } from "@/content/message"

export function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="message-page flex min-h-svh items-center justify-center px-5 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-rose-200/70 bg-[#fffaf6] px-7 py-10 text-center text-[#48323a] shadow-[0_24px_80px_-36px_rgba(122,56,75,0.4)] sm:px-12 sm:py-14">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-[#f7e2e6] text-[#9b5367]">
          <Mail aria-hidden="true" className="size-6" />
        </div>
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#91576a] uppercase">
          {message.eyebrow}
        </p>
        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
          {message.title}
        </h1>
        <div aria-live="polite">
          {isOpen ? (
            <div className="mt-6 space-y-4 text-base leading-7">
              {message.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="pt-2 font-serif text-lg italic">{message.signoff}</p>
            </div>
          ) : (
            <p className="mt-5 leading-7 text-[#735b63]">{message.preview}</p>
          )}
        </div>
        <Button
          className="mt-8 h-11 rounded-full bg-[#88475d] px-6 text-white hover:bg-[#71394d]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close message" : "Open message"}
          {isOpen ? <RotateCcw aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        </Button>
      </section>
    </main>
  )
}

export default App
