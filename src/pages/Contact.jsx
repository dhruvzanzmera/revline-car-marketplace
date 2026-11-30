import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Mail, MapPin, Minus, Phone, Plus, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import FormField from '../components/common/FormField'
import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import Spinner from '../components/common/Spinner'
import { COMPANY, FAQS } from '../data/content'
import useSEO from '../hooks/useSEO'
import { faqSchema, graph } from '../utils/seo'
import useForm from '../hooks/useForm'
import { isEmail, isPhone, required } from '../utils/validation'

const RULES = {
  name: (v) => (!v.trim() ? 'Name is required' : v.trim().length < 2 ? 'Name looks too short' : undefined),
  email: (v) => (!v.trim() ? 'Email is required' : !isEmail(v) ? 'Enter a valid email address' : undefined),
  phone: (v) => (!v.trim() ? 'Phone number is required' : !isPhone(v) ? 'Enter a valid 10-digit mobile number' : undefined),
  subject: required('Topic'),
  message: (v) => (v.trim().length < 20 ? `Message should be at least 20 characters (${v.trim().length}/20)` : undefined),
}

const CHANNELS = [
  { icon: Phone, title: 'Call us', value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, '')}` },
  { icon: Mail, title: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: MapPin, title: 'Visit', value: COMPANY.address },
  { icon: Clock, title: 'Hours', value: COMPANY.hours },
]

export default function Contact() {
  useSEO({
    title: 'Contact Us',
    description: `Questions about buying, selling or financing a used car? Call ${COMPANY.phone}, email ${COMPANY.email} or send us a message — we reply within one business day.`,
    jsonLd: graph(faqSchema(FAQS)),
  })
  const { hash } = useLocation()
  const { bind, errors, check, reset, submitting, setSubmitting } = useForm(
    { name: '', email: '', phone: '', subject: '', message: '' },
    RULES,
  )

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 400)
    return () => clearTimeout(t)
  }, [hash])

  const submit = async (e) => {
    e.preventDefault()
    if (!check()) {
      toast.error('Please fix the highlighted fields')
      return
    }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1000)) // simulated request
    setSubmitting(false)
    toast.success('Message sent! We’ll get back to you within one business day.')
    reset()
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We’d love to hear from you"
        subtitle="Questions about a listing, selling your car or financing? Our team usually replies within a few hours."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {CHANNELS.map(({ icon: Icon, title, value, href }, i) => {
              const content = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric-50 text-electric-500 transition group-hover:bg-electric-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-400">{title}</p>
                    <p className="mt-0.5 font-semibold break-words text-navy-900">{value}</p>
                  </div>
                </>
              )
              return (
                <Reveal key={title} delay={i * 0.06}>
                  {href ? (
                    <a href={href} className="card group flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-electric-200 hover:shadow-card-hover">{content}</a>
                  ) : (
                    <div className="card group flex items-center gap-4 p-5">{content}</div>
                  )}
                </Reveal>
              )
            })}
            <Reveal className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-white">
              <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-electric-500/40 blur-3xl" />
              <p className="relative font-display text-lg font-semibold">Visit our Ahmedabad experience centre</p>
              <p className="relative mt-1 text-sm text-slate-300">Walk in for a test drive, free valuation or a coffee — no appointment needed.</p>
            </Reveal>
          </div>

          <Reveal className="card p-6 sm:p-10">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-1 text-slate-500">Fill in the form and we’ll be in touch.</p>
            <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" error={errors.name} required>
                <input className="input" autoComplete="name" placeholder="Your name" {...bind('name')} />
              </FormField>
              <FormField label="Email" error={errors.email} required>
                <input className="input" type="email" autoComplete="email" placeholder="you@example.com" {...bind('email')} />
              </FormField>
              <FormField label="Phone" error={errors.phone} required>
                <input className="input" type="tel" autoComplete="tel" placeholder="98765 43210" {...bind('phone')} />
              </FormField>
              <FormField label="Topic" error={errors.subject} required>
                <select className="input" {...bind('subject')}>
                  <option value="">Choose a topic</option>
                  <option>Buying a car</option>
                  <option>Selling my car</option>
                  <option>Financing & EMI</option>
                  <option>Paperwork & RC transfer</option>
                  <option>Something else</option>
                </select>
              </FormField>
              <FormField label="Message" error={errors.message} required className="sm:col-span-2">
                <textarea className="input min-h-36 resize-y" placeholder="How can we help?" {...bind('message')} />
              </FormField>
              <div className="sm:col-span-2">
                <button type="submit" disabled={submitting} className="btn-primary w-full !py-3.5 text-base sm:w-auto sm:!px-10">
                  {submitting ? <Spinner /> : <Send className="h-4 w-4" />}
                  {submitting ? 'Sending…' : 'Send message'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" align="center" />
          <FaqList />
        </div>
      </section>
    </>
  )
}

function FaqList() {
  const [open, setOpen] = useState(0)
  return (
    <div className="space-y-3">
      {FAQS.map((f, i) => {
        const isOpen = open === i
        return (
          <Reveal key={f.q} delay={i * 0.04}>
            <div className={`rounded-2xl border transition ${isOpen ? 'border-electric-200 bg-electric-50/40 shadow-card' : 'border-slate-200 bg-white'}`}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-navy-900">{f.q}</span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? 'bg-electric-500 text-white' : 'bg-slate-100 text-navy-900'}`}>
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-slate-600">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
