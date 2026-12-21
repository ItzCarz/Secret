import { useState } from "react"
import { ArrowRight, Mail, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { message } from "@/content/message"

export function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="flex min-h-svh items-center justify-center bg-gradient-to-br from-background via-muted to-accent px-5 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-border bg-card px-7 py-10 text-center text-card-foreground shadow-lg sm:px-12 sm:py-14">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Mail aria-hidden="true" className="size-6" />
        </div>
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          {message.eyebrow}
        </p>
        <h1 className="font-heading text-4xl leading-tight sm:text-5xl">
          {message.title}
        </h1>
        <div aria-live="polite">
          {isOpen ? (
            <div className="mt-6 space-y-4 text-base leading-7">
              {message.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="pt-2 font-heading text-lg italic">{message.signoff}</p>
            </div>
          ) : (
            <p className="mt-5 leading-7 text-muted-foreground">{message.preview}</p>
          )}
        </div>
        <Button
          className="mt-8 h-11 rounded-full px-6"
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
