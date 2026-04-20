"use client"

import type React from "react"
import { CheckCircle2, HeartHandshake, ShieldCheck, Truck } from "lucide-react"
import { Link } from "react-router-dom"

const values = [
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description: "We focus on dependable medical equipment sourced with professional standards in mind.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Fast and careful handling so your essential supplies arrive safely and on time.",
  },
  {
    icon: HeartHandshake,
    title: "Support That Cares",
    description: "Our team is committed to helping healthcare professionals get what they need quickly.",
  },
]

const highlights = [
  "Medical supplies tailored for clinics and hospitals",
  "Simple ordering and account management",
  "Responsive support for product and order questions",
]

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <section className="bg-white/70 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-primary-600 font-semibold uppercase tracking-[0.25em] text-sm mb-4">About Us</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
              Delivering dependable surgical and medical supplies for modern healthcare teams.
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-8">
              SurgicalShop is built to make it easier for clinics, hospitals, and healthcare professionals to find the products they need, manage orders, and receive support with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Who we are</h2>
            <p className="text-gray-600 leading-7 mb-4">
              We’re focused on making healthcare procurement straightforward, reliable, and efficient. Our platform helps teams browse products, place orders, and stay organized in one place.
            </p>
            <p className="text-gray-600 leading-7">
              Whether you’re restocking essentials or exploring new equipment, we aim to provide a clean experience and dependable service from first click to delivery.
            </p>
          </div>

          <div className="grid gap-4">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="card p-5 sm:p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-yellow-100 text-yellow-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{value.title}</h3>
                    <p className="text-gray-600 leading-6">{value.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white/80 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What we bring to healthcare teams</h2>
              <ul className="space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-primary-600 text-white p-6 sm:p-8 shadow-lg">
              <p className="text-yellow-300 font-semibold uppercase tracking-[0.2em] text-sm mb-3">Need help?</p>
              <h3 className="text-2xl font-bold mb-3">We’re here to support your next order.</h3>
              <p className="text-primary-50 leading-7 mb-6">
                Reach out if you want help with products, bulk orders, or account questions.
              </p>
              <Link to="/contact" className="btn bg-yellow-400 px-5 py-2 text-gray-900 hover:bg-yellow-300">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About