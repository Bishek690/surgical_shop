"use client"

import type React from "react"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle2, ClipboardList, ShieldCheck, Stethoscope, Truck, Wrench } from "lucide-react"

const stats = [
	{ label: "Healthcare Partners", value: "250+" },
	{ label: "Products Available", value: "1,500+" },
	{ label: "Support Coverage", value: "24/7" },
	{ label: "Service Response", value: "Same Day" },
]

const processSteps = [
	{
		title: "Tell Us Your Requirement",
		description: "Share equipment, instrument, or service needs for your clinic or hospital.",
		icon: ClipboardList,
	},
	{
		title: "Get Expert Recommendation",
		description: "Our team suggests the right products and service plan including AMC/CMC options.",
		icon: CheckCircle2,
	},
	{
		title: "Delivery, Setup & Support",
		description: "We deliver, install, and continue with maintenance and technical support.",
		icon: Truck,
	},
]

const Home: React.FC = () => {
	return (
		<div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
			<section className="relative overflow-hidden border-b border-gray-200">
				<div
					className="absolute inset-0 bg-cover bg-center"
					style={{ backgroundImage: "url('/hero-medical.svg')" }}
				/>
				<div className="absolute inset-0 bg-gray-900/35" />
				<div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
					<div className="relative max-w-3xl">
						<p className="text-primary-100 font-semibold uppercase tracking-[0.25em] text-sm mb-4">Welcome</p>
						<h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 text-white">
							Complete surgical and medical equipment solutions.
						</h1>
						<p className="text-gray-100 text-base sm:text-lg leading-8">
							Discover quality products, trusted services, and expert support for hospitals, clinics, and healthcare
							professionals.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<Link
								to="/products"
								className="inline-flex items-center justify-center rounded-md bg-yellow-400 px-6 py-3 text-base font-semibold text-gray-900 hover:bg-yellow-300 transition-colors"
							>
								Browse Products
							</Link>
							<Link
								to="/services"
								className="inline-flex items-center justify-center rounded-md border border-white/70 bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20 transition-colors"
							>
								View Services
							</Link>
						</div>

					</div>
				</div>
			</section>

			<section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
					{stats.map((item) => (
						<div key={item.label} className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 text-center">
							<p className="text-2xl sm:text-3xl font-bold text-gray-900">{item.value}</p>
							<p className="text-xs sm:text-sm text-gray-600 mt-1">{item.label}</p>
						</div>
					))}
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
					<div className="card p-6 sm:p-8">
						<div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
							<Stethoscope className="w-6 h-6 text-primary-600" />
						</div>
						<h3 className="text-xl font-bold text-gray-900 mb-3">Medical Product Range</h3>
						<p className="text-gray-600 text-sm leading-6">
							Surgical instruments, diagnostic devices, and hospital essentials from reliable suppliers.
						</p>
					</div>

					<div className="card p-6 sm:p-8">
						<div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
							<Wrench className="w-6 h-6 text-primary-600" />
						</div>
						<h3 className="text-xl font-bold text-gray-900 mb-3">Installation & Maintenance</h3>
						<p className="text-gray-600 text-sm leading-6">
							Professional setup, repair, AMC, and CMC services to keep your equipment running smoothly.
						</p>
					</div>

					<div className="card p-6 sm:p-8">
						<div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
							<ShieldCheck className="w-6 h-6 text-primary-600" />
						</div>
						<h3 className="text-xl font-bold text-gray-900 mb-3">Trusted Support</h3>
						<p className="text-gray-600 text-sm leading-6">
							Dedicated assistance for product selection, technical guidance, and after-sales support.
						</p>
					</div>
				</div>
			</section>

			<section className="bg-white/60 border-y border-gray-200">
				<div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
					<div className="max-w-3xl mb-8">
						<p className="text-primary-600 font-semibold uppercase tracking-[0.25em] text-sm mb-3">How it works</p>
						<h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Simple process, reliable results.</h2>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{processSteps.map((step) => {
							const Icon = step.icon
							return (
								<div key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6">
									<div className="w-11 h-11 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
										<Icon className="w-5 h-5 text-primary-600" />
									</div>
									<h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
									<p className="text-sm text-gray-600 leading-6">{step.description}</p>
								</div>
							)
						})}
					</div>
				</div>
			</section>

			<section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
				<div className="rounded-2xl bg-gray-900 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div className="max-w-2xl">
						<h2 className="text-2xl sm:text-3xl font-bold mb-3">Need help choosing equipment or service plans?</h2>
						<p className="text-gray-300 text-sm sm:text-base leading-7">
							Talk to our specialists for product guidance, installation planning, and AMC/CMC consultation.
						</p>
					</div>

					<div className="flex flex-wrap gap-3">
						<Link
							to="/contact"
							className="inline-flex items-center justify-center rounded-md bg-yellow-400 px-6 py-3 text-sm sm:text-base font-semibold text-gray-900 hover:bg-yellow-300 transition-colors"
						>
							Contact Us
							<ArrowRight className="w-4 h-4 ml-2" />
						</Link>
						<Link
							to="/services"
							className="inline-flex items-center justify-center rounded-md border border-gray-600 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-gray-800 transition-colors"
						>
							Explore Services
						</Link>
					</div>
				</div>
			</section>
		</div>
	)
}

export default Home
