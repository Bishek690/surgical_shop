"use client"

import type React from "react"
import { useNavigate } from "react-router-dom"
import { Clock, Hammer, Heart, Package, Shield, Wrench } from "lucide-react"

const services = [
  {
    icon: Package,
    title: "Surgical Instruments & Equipment Supply",
    description: "Comprehensive range of surgical instruments, scalpels, forceps, retractors, and specialized surgical equipment for general and specialized surgeries.",
  },
  {
    icon: Heart,
    title: "Medical Equipment & Diagnostic Devices",
    description: "Wide selection of diagnostic equipment, patient monitors, ventilators, ultrasound machines, and other critical medical devices for healthcare facilities.",
  },
  {
    icon: Clock,
    title: "Professional Installation Services",
    description: "Expert installation and setup of medical equipment with proper calibration and staff training to ensure optimal performance and safety.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Repair Services",
    description: "Preventive maintenance programs and emergency repair services to keep your medical equipment running smoothly with minimal downtime.",
  },
  {
    icon: Hammer,
    title: "Annual Maintenance Contracts (AMC)",
    description: "Comprehensive AMC packages including regular inspections, parts replacement, technical support, and priority service with fixed annual costs.",
  },
  {
    icon: Shield,
    title: "Comprehensive Maintenance Contracts (CMC)",
    description: "All-inclusive CMC programs covering maintenance, repairs, spare parts, emergency support, and replacement equipment during service periods.",
  },
]

const whyChooseUs = [
  "Certified technicians with extensive medical equipment experience",
  "Full range of surgical instruments and medical equipment in stock",
  "Professional installation with staff training included",
  "24/7 emergency repair and support services available",
  "Flexible AMC and CMC packages tailored to your facility's needs",
  "Transparent pricing with no hidden charges on maintenance contracts",
]

const Services: React.FC = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <section className="bg-white/70 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-primary-600 font-semibold uppercase tracking-[0.25em] text-sm mb-4">Our Services</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
              Complete surgical equipment and medical solutions.
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-8">
              SurgicalShop provides comprehensive services including surgical instruments, medical equipment supply, professional installation, maintenance, and flexible contract options (AMC/CMC) for healthcare facilities.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div key={index} className="card p-6 sm:p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-6">{service.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Why Choose SurgicalShop?</h2>
              <ul className="space-y-4">
                {whyChooseUs.map((reason, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 text-sm sm:text-base leading-6">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8 bg-gradient-to-br from-primary-50 to-secondary-50">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Get Started Today</h3>
              <p className="text-gray-600 mb-6">
                Join healthcare professionals who trust SurgicalShop for their medical supply needs. Browse our catalog, place orders, and experience reliable service.
              </p>
              <button
                onClick={() => navigate("/products")}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Have Questions?</h2>
          <p className="text-gray-600 text-base sm:text-lg mb-8">
            Our support team is ready to help you find the right products and solutions for your healthcare facility.
          </p>
          <button
            onClick={() => navigate("/contact")}
            className="inline-flex items-center justify-center rounded-md bg-primary-600 px-6 py-3 text-base font-semibold text-white hover:bg-primary-700 transition-colors"
          >
            Contact Support
          </button>
        </div>
      </section>
    </div>
  )
}

export default Services
