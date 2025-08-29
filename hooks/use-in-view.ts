// Simple IntersectionObserver helper to add in-view animation classes
"use client"

import { useEffect, useRef, useState } from "react"

export function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2, ...options },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return {
    ref,
    inView,
    inViewClass: inView ? "opacity-100 translate-y-0" : "",
  }
}
