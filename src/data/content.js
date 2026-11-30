import { BadgeCheck, FileCheck2, HandCoins, ShieldCheck } from 'lucide-react'

// Static marketing copy shared across pages (not car data — that lives in cars.json).

export const COMPANY = {
  name: 'Revline',
  tagline: 'Certified Pre-Owned',
  email: 'hello@revline.in',
  phone: '+91 98765 43210',
  address: 'SG Highway, Ahmedabad, Gujarat',
  hours: 'Mon – Sat, 9:30 AM – 7:30 PM',
}

export const STATS = [
  { value: 12500, suffix: '+', label: 'Cars sold' },
  { value: 98, suffix: '%', label: 'Happy buyers' },
  { value: 200, suffix: '-point', label: 'Inspection checklist' },
  { value: 18, suffix: '', label: 'Cities served' },
]

export const TESTIMONIALS = [
  {
    name: 'Priya Mehta',
    role: 'Bought a Hyundai Creta',
    city: 'Surat',
    quote:
      'The inspection report was more detailed than anything I had seen. Price was exactly what was listed — no surprises at the paperwork stage.',
    rating: 5,
  },
  {
    name: 'Arjun Desai',
    role: 'Sold his Honda City',
    city: 'Vadodara',
    quote:
      'Listed my car on a Sunday and had three genuine buyers by Tuesday. The valuation was fair and the transfer was handled end to end.',
    rating: 5,
  },
  {
    name: 'Neha Patel',
    role: 'Bought a Kia Seltos',
    city: 'Ahmedabad',
    quote:
      'I compared five platforms. Revline was the only one where the photos, the kilometres and the service history all matched the actual car.',
    rating: 5,
  },
  {
    name: 'Rohan Shah',
    role: 'Bought a Toyota Innova',
    city: 'Gandhinagar',
    quote:
      'Test drive at home, loan approved in a day and the car delivered freshly serviced. Exactly how buying a used car should feel.',
    rating: 4,
  },
]

export const FAQS = [
  {
    q: 'Are all cars on Revline inspected?',
    a: 'Every dealer listing passes a 200-point inspection covering engine, transmission, suspension, electricals and body. Private listings carry a “Seller listed” badge and can be inspected on request.',
  },
  {
    q: 'Can I book a test drive at home?',
    a: 'Yes. Use the Contact Seller button on any listing and choose a slot. Doorstep test drives are free within city limits.',
  },
  {
    q: 'Do you help with car loans?',
    a: 'We partner with leading banks and NBFCs. EMI figures on listings are indicative (20% down, 9.5% p.a., 5 years); final terms depend on your profile.',
  },
  {
    q: 'How long does it take to sell my car?',
    a: 'Most well-priced cars receive genuine enquiries within 48 hours. Our team helps with valuation, photos and paperwork so you can close quickly.',
  },
  {
    q: 'Who handles the RC transfer?',
    a: 'For dealer purchases we manage the full RC transfer, insurance transfer and NOC where required. For private sales we provide a checklist and support.',
  },
]

export const FEATURES = [
  { icon: ShieldCheck, title: '200-point inspection', text: 'Engine, gearbox, suspension, electricals and body — checked by certified technicians before a car goes live.' },
  { icon: HandCoins, title: 'Fair, fixed pricing', text: 'Prices benchmarked against live market data. No inflated tags, no last-minute haggling games.' },
  { icon: FileCheck2, title: 'Paperwork handled', text: 'RC transfer, insurance and NOC managed end to end, so ownership changes hands cleanly.' },
  { icon: BadgeCheck, title: 'Verified sellers', text: 'Every dealer and owner is KYC-verified. Odometer readings are cross-checked with service records.' },
]
