'use client'
import { useRef, type ReactNode, type CSSProperties } from 'react'
import {
  LazyMotion,
  domAnimation,
  MotionConfig,
  type MotionStyle,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion'
import * as m from 'framer-motion/m'

export function Motion({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  )
}

export function Magnet({
  children,
  href,
  className = '',
}: {
  children: ReactNode
  href: string
  className?: string
}) {
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 170, damping: 17 })
  const y = useSpring(0, { stiffness: 170, damping: 17 })
  return (
    <m.a
      href={href}
      style={reduced ? undefined : { x, y }}
      className={'magnet ' + className}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - box.left - box.width / 2) * 0.17)
        y.set((e.clientY - box.top - box.height / 2) * 0.3)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.a>
  )
}

export function Entry({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const entered = useInView(ref, { once: true, margin: '0px 0px -4% 0px' })
  return (
    <div
      ref={ref}
      className={className + (entered ? ' entered' : '')}
      style={{ '--delay': delay + 'ms' } as CSSProperties}
    >
      {children}
    </div>
  )
}

export function Strip({ reverse = false, children }: { reverse?: boolean; children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const reduced = useReducedMotion()
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['0%', '-28%'] : ['-28%', '0%'])
  return (
    <div ref={target}>
      <m.div className="strip" style={reduced ? undefined : { x }}>
        {children}
      </m.div>
    </div>
  )
}

export function Reading({ text }: { text: string }) {
  const target = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start .92', 'end .52'] })
  const reduced = useReducedMotion()
  const words = text.split(' ')
  const reveal = useTransform(scrollYProgress, [0, 1], [0, words.length + 1])
  return (
    <m.p
      ref={target}
      className="reading"
      style={reduced ? undefined : ({ '--read': reveal } as MotionStyle)}
    >
      {words.map((word, i) => (
        <span style={{ '--i': i } as CSSProperties} key={i}>
          {word}{' '}
        </span>
      ))}
    </m.p>
  )
}

export function StackCard({
  children,
  index,
  count,
}: {
  children: ReactNode
  index: number
  count: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (count - index - 1) * 0.022])
  const reduced = useReducedMotion()
  return (
    <div ref={ref} className="stack" style={{ '--n': index } as CSSProperties}>
      <m.div className="stack-inner" style={reduced ? undefined : { scale }}>
        {children}
      </m.div>
    </div>
  )
}
