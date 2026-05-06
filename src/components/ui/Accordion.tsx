'use client'

import { useState } from 'react'

export interface AccordionItem {
  question: string
  answer?: string
}

interface AccordionProps {
  items: AccordionItem[]
  className?: string
}

export default function Accordion({ items, className = '' }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className={`grid gap-2 ${className}`}>
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full bg-white rounded-pill px-7 py-5 flex justify-between items-center gap-4 text-left transition-shadow hover:shadow-card"
          >
            <h4 className="font-display font-bold text-[17px] text-ink m-0 tracking-[-0.01em]">
              {item.question}
            </h4>
            <div className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center font-extrabold shrink-0 text-[20px] leading-none">
              {open === i ? '−' : '+'}
            </div>
          </button>
          {open === i && item.answer && (
            <div className="px-7 py-4 text-[15px] text-gray-700 leading-relaxed bg-white/60 rounded-b-2xl -mt-1">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
