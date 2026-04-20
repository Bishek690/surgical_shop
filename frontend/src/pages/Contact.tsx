"use client"

import type React from "react"
import { useForm } from "react-hook-form"
import { Mail, MapPin, Phone, Send } from "lucide-react"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

const contactDetails = [
  {
    icon: Phone,
    title: "Phone",
    value: "+977 9800000000",
  },
  {
    icon: Mail,
    title: "Email",
    value: "support@surgicalshop.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Kathmandu, Nepal",
  },
]

const Contact: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>()

  const onSubmit = () => {
    // UI-only page for now
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <section className="bg-white/70 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-primary-600 font-semibold uppercase tracking-[0.25em] text-sm mb-4">Contact</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
              Get in touch with our support team.
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-8">
              Have a question about products, orders, or your account? We’re ready to help.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <div className="space-y-4">
            {contactDetails.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="card p-5 sm:p-6 flex items-start gap-4 bg-white/90">
                  <div className="w-11 h-11 rounded-xl bg-yellow-100 text-yellow-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600">{item.value}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="card p-6 sm:p-8 bg-white/90">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a message</h2>
            <p className="text-gray-600 mb-6">Fill out the form below and we’ll get back to you soon.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  className="input"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  className="input"
                  {...register("subject", { required: "Subject is required" })}
                />
                {errors.subject && <p className="mt-2 text-sm text-red-600">{errors.subject.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="input h-auto"
                  {...register("message", { required: "Message is required" })}
                />
                {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message.message}</p>}
              </div>

              <button type="submit" className="btn bg-yellow-400 text-gray-900 py-3 px-3 hover:bg-yellow-300 w-full sm:w-auto px-6">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact