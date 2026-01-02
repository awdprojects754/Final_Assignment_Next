"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Features() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)

  useEffect(() => {
    setIsVisible(true)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const observedElements = document.querySelectorAll(".observe-me")
    observedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      title: "Menu Management",
      description: "Create, update, and manage your digital menu with real-time pricing and availability.",
      icon: "📋",
      color: "from-orange-500 to-orange-600",
      benefits: ["Real-time updates", "Easy organization", "Multi-location support", "Photo galleries"],
    },
    {
      title: "QR Code System",
      description: "Generate custom QR codes for contactless ordering and digital menu access.",
      icon: "📱",
      color: "from-blue-500 to-blue-600",
      benefits: ["Contactless ordering", "Custom branding", "Analytics tracking", "Easy updates"],
    },
    {
      title: "Billing & Payments",
      description: "Smart billing system with multiple payment options and digital receipts.",
      icon: "💳",
      color: "from-green-500 to-green-600",
      benefits: ["Multiple payment methods", "Digital receipts", "Tax calculations", "Tip management"],
    },
    {
      title: "Reservations",
      description: "Complete reservation management system with table booking and waitlist.",
      icon: "📅",
      color: "from-purple-500 to-purple-600",
      benefits: ["Online bookings", "Table management", "Automated reminders", "Waitlist system"],
    },
    {
      title: "Analytics & Reports",
      description: "Comprehensive analytics and reporting to track performance and growth.",
      icon: "📊",
      color: "from-red-500 to-red-600",
      benefits: ["Sales tracking", "Performance metrics", "Custom reports", "Data export"],
    },
    {
      title: "Website Builder",
      description: "Create beautiful, responsive websites with our drag-and-drop builder.",
      icon: "🌐",
      color: "from-teal-500 to-teal-600",
      benefits: ["Responsive design", "SEO optimized", "Easy customization", "Online ordering"],
    },
  ]

  return (
    <div className="bg-white overflow-hidden">
      
      <section className="relative bg-gradient-to-br from-orange-600 via-red-700 to-amber-800 text-white py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="mb-8 flex justify-center">
              <div className="relative w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center animate-float">
                <span className="text-4xl">✨</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Powerful
              <span className="block bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Features
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-3xl mx-auto leading-relaxed">
              Everything you need to run a successful restaurant, all in one platform.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Complete Restaurant
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Management Suite
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover all the tools you need to streamline operations and grow your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-orange-200 transition-all duration-500 transform hover:-translate-y-2 observe-me"
                style={{ animationDelay: `${index * 100}ms` }}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center text-3xl text-white mb-6 transform transition-transform duration-300 ${activeFeature === index ? "scale-110" : ""}`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="text-orange-500 mr-2">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience These Features?</h2>
          <p className="text-xl text-orange-100 mb-8">
            Start your free trial today and see how our platform can transform your restaurant.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  )
}
