"use client"

import type React from "react"
import Link from "next/link"
import { useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import {
  Brain,
  Sparkles,
  Boxes,
  Workflow,
  Users,
  Wallet,
  CheckSquare,
  UserPlus,
  Bot,
  Sprout,
  Network,
} from "lucide-react"
import ParticlesCanvas from "@/components/particles-canvas"
import { useInView } from "@/hooks/use-in-view"
import type { LucideIcon } from "lucide-react"

// 5-color palette:
// - Primary: cyan (#06b6d4)
// - Accent: purple (#8b5cf6)
// - Neutrals: dark background, slate gray, off-white

function SectionWrapper({
  id,
  children,
  className = "",
}: {
  id: string
  children: React.ReactNode
  className?: string
}) {
  const { ref, inViewClass } = useInView()
  return (
    <section
      id={id}
      ref={ref as any}
      className={`opacity-0 translate-y-6 transition-all duration-700 ease-out ${inViewClass} ${className}`}
    >
      {children}
    </section>
  )
}

function Nav() {
  const onScrollTo = useCallback((hash: string) => {
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]" aria-hidden />
          <span className="font-semibold text-cyan-300 text-2xl ">Codevamp</span>
          <span className="text-slate-400 text-2xl">Technologies</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <button className="hover:text-cyan-300 transition-colors" onClick={() => onScrollTo("#about")}>
            About
          </button>
          <button className="hover:text-cyan-300 transition-colors" onClick={() => onScrollTo("#work")}>
            Our Work
          </button>
          <button className="hover:text-cyan-300 transition-colors" onClick={() => onScrollTo("#why-us")}>
            Why Us
          </button>
          <button className="hover:text-cyan-300 transition-colors" onClick={() => onScrollTo("#contact")}>
            Contact
          </button>
        </nav>
        <Button
          onClick={() => onScrollTo("#contact")}
          className="hidden md:inline-flex bg-cyan-600/80 hover:bg-cyan-500 text-white shadow-[0_0_25px_rgba(6,182,212,0.35)]"
        >
          Start a project
        </Button>
      </div>
    </header>
  )
}

function Hero() {
  const onScrollToWork = () => {
    const el = document.querySelector("#work")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  const onScrollToContact = () => {
    const el = document.querySelector("#contact")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="relative min-h-[92vh] pt-24 pb-12 flex items-center">
      {/* Animated neon gradient (brief requested gradients in hero) */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-purple-500/10 to-transparent"
        aria-hidden
      />
      <ParticlesCanvas />
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="max-w-3xl">
          <h1 className="text-pretty font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            <span className="text-white">Codevamp Technologies –</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-200 to-purple-300">
              Engineering AI-Powered Futures
            </span>
          </h1>
          <p className="mt-5 text-slate-300 leading-relaxed max-w-2xl">
            We design AI systems, SaaS platforms, and digital solutions that empower businesses worldwide.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={onScrollToWork}
              className="bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_28px_rgba(6,182,212,0.45)]"
            >
              Explore Our Work
            </Button>
            <Button
              onClick={onScrollToContact}
              variant="outline"
              className="border-cyan-500/50 text-cyan-200 hover:bg-cyan-500/10 hover:text-cyan-100 backdrop-blur bg-transparent"
            >
              Contact Us
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-2 text-sm text-slate-400">
            <Sparkles className="size-4 text-purple-400" aria-hidden />
            <span> info@codevamp.net </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function About() {
  return (
    <SectionWrapper id="about" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-balance text-3xl sm:text-4xl font-bold text-white">About Us</h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Codevamp Technologies is an innovation-first company specializing in AI-powered applications, SaaS
              products, and enterprise-grade software. We combine cutting-edge technology with bold design to build the
              future of digital transformation.
            </p>
          </div>
          <div className="grid gap-4">
            <Card className="bg-white/5 border-white/10 backdrop-blur hover:border-cyan-500/40 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-cyan-200">Vision</CardTitle>
                <CardDescription className="text-slate-400">Bold, human-centric AI for every business.</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-white/5 border-white/10 backdrop-blur hover:border-cyan-500/40 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-cyan-200">Mission</CardTitle>
                <CardDescription className="text-slate-400">
                  Deliver transformative AI systems with measurable impact.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-white/5 border-white/10 backdrop-blur hover:border-cyan-500/40 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-cyan-200">Values</CardTitle>
                <CardDescription className="text-slate-400">
                  Innovation, reliability, and design excellence.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

function WorkCard({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  const { ref, inViewClass } = useInView()
  return (
    <div ref={ref as any} className={`opacity-0 translate-y-6 transition-all duration-700 ease-out ${inViewClass}`}>
      <Card className="bg-white/5 border-white/10 backdrop-blur hover:border-cyan-500/50 transition-colors">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <Icon className="size-5 text-cyan-300" aria-hidden />
            <CardTitle className="text-white">{title}</CardTitle>
          </div>
          <CardDescription className="text-slate-400">{description}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}

function Work() {
  const projects = [
    { title: "Employee Management System", description: "Smart HR workflows.", icon: Users },
    { title: "Payroll Management System", description: "Seamless salary automation.", icon: Wallet },
    { title: "Task Management System", description: "AI-powered productivity booster.", icon: CheckSquare },
    { title: "Applicant Management System", description: "Intelligent hiring made easy.", icon: UserPlus },
    { title: "Qora.ai", description: "AI Agents for Marketing & Finance.", icon: Bot },
    { title: "Agri Business App", description: "AI chatbot & voice agent for farmers.", icon: Sprout },
    { title: "Galix.ai", description: "One AI platform for all commercial applications.", icon: Network },
    { title: "Operations Management System", description: "Financial tech operations management.", icon: Sparkles },
    { title: "Lend Grid", description: "Loan aggregator commision management.", icon: Boxes },
  ]
  return (
    <SectionWrapper id="work" className="py-16 relative overflow-hidden">
      <ParticlesCanvas />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.08),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.08),transparent_40%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4">
        <h2 className="text-balance text-3xl sm:text-4xl font-bold text-white">Our Work</h2>
        <p className="mt-2 text-slate-300">Selected projects and platforms we’ve engineered.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => (
            <WorkCard key={p.title} title={p.title} description={p.description} icon={p.icon} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

function WhyUs() {
  const items = [
    { icon: Sparkles, title: "Innovation", desc: "Future-focused solutions with real impact." },
    { icon: Boxes, title: "Scalability", desc: "Architected for growth and reliability." },
    { icon: Brain, title: "AI Expertise", desc: "Deep ML/AI systems and agentic apps." },
    { icon: Workflow, title: "End-to-End Delivery", desc: "From strategy to production and beyond." },
  ]
  return (
    <SectionWrapper id="why-us" className="py-16 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-fixed bg-[repeating-linear-gradient(90deg,rgba(148,163,184,0.06)_0,rgba(148,163,184,0.06)_1px,transparent_1px,transparent_40px)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4">
        <h2 className="text-balance text-3xl sm:text-4xl font-bold text-white">Why Choose Us</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, title, desc }) => (
            <Card
              key={title}
              className="bg-white/5 border-white/10 backdrop-blur hover:border-cyan-500/50 transition-colors"
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Icon className="size-5 text-cyan-300" aria-hidden />
                  <h3 className="text-white font-semibold">{title}</h3>
                </div>
                <p className="mt-3 text-slate-400 text-sm leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

function Contact() {
  const { toast } = useToast()
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = data.get("name")
    toast({
      title: "Message sent",
      description: `Thanks${name ? `, ${name}` : ""}! We’ll get back to you shortly.`,
    })
    e.currentTarget.reset()
  }

  return (
    <SectionWrapper id="contact" className="py-16">
      <ParticlesCanvas />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-balance text-3xl sm:text-4xl font-bold text-white">Let’s Build the Future Together</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Tell us about your goals, and we’ll craft an AI-powered solution tailored for your business.
            </p>
            {/* <div className="mt-6 flex items-center gap-4">
              <Link
                href="https://www.linkedin.com"
                target="_blank"
                className="text-slate-300 hover:text-cyan-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                className="text-slate-300 hover:text-cyan-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="size-5" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="text-slate-300 hover:text-cyan-300 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="size-5" />
              </Link>
            </div> */}
          </div>
          <Card className="bg-white/5 border-white/10 backdrop-blur">
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <label htmlFor="name" className="sr-only">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    className="bg-black/40 border-white/10 text-white placeholder:text-slate-500"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    className="bg-black/40 border-white/10 text-white placeholder:text-slate-500"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    className="min-h-[140px] bg-black/40 border-white/10 text-white placeholder:text-slate-500"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_28px_rgba(6,182,212,0.45)]"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-slate-400">
        © 2025 <span className="text-cyan-300">Codevamp Technologies</span> | AI-Powered Innovation
      </div>
    </footer>
  )
}

export default function Page() {
  return (
    <main className="bg-background text-foreground min-h-screen relative">
      <Nav />
      <Hero />
      <About />
      <Work />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  )
}
