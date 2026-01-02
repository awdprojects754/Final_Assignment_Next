"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [isVisible, setIsVisible] = useState(false)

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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const observedElements = document.querySelectorAll(".observe-me")
    observedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const serviceCategories = [
    { id: "all", label: "All Services", icon: "⭐", count: 5 },
    { id: "website", label: "Website Templates", icon: "🌐", count: 1 },
    { id: "qr", label: "QR Code Generator", icon: "📱", count: 1 },
    { id: "bill", label: "Bill Generator", icon: "🧾", count: 1 },
    { id: "reservation", label: "Reservation System", icon: "📅", count: 1 },
    { id: "reports", label: "Sales Reports", icon: "📊", count: 1 },
  ]

  const allServices = [
    {
      id: "website-templates",
      name: "Website Templates",
      description:
        "Beautiful, responsive website templates designed specifically for restaurants with online ordering and menu display.",
      icon: "🌐",
      category: "website",
      color: "from-orange-500 to-orange-600",
      features: ["Responsive design", "Online ordering integration", "Menu display", "Contact forms", "SEO optimized"],
      duration: "3-5 days",
      price: "Starting at $499",
      popular: true,
    },
    {
      id: "qr-code-generator",
      name: "QR Code Generator",
      description: "Generate custom QR codes for your digital menus, table ordering, and promotional campaigns.",
      icon: "📱",
      category: "qr",
      color: "from-amber-500 to-amber-600",
      features: ["Custom QR codes", "Menu linking", "Table ordering", "Analytics tracking", "Brand customization"],
      duration: "1-2 days",
      price: "Starting at $199",
      popular: true,
    },
    {
      id: "bill-generator",
      name: "Bill Generator (QR Based)",
      description: "Smart bill generation system with QR code integration for easy payments and digital receipts.",
      icon: "🧾",
      category: "bill",
      color: "from-yellow-500 to-yellow-600",
      features: ["QR code bills", "Digital receipts", "Payment integration", "Tax calculations", "Tip management"],
      duration: "2-3 days",
      price: "Starting at $299",
      popular: false,
    },
    {
      id: "reservation-system",
      name: "Reservation System",
      description: "Complete online reservation system with table management, waitlist, and customer notifications.",
      icon: "📅",
      category: "reservation",
      color: "from-red-500 to-red-600",
      features: ["Online bookings", "Table management", "Waitlist system", "Email/SMS notifications", "Calendar sync"],
      duration: "4-6 days",
      price: "Starting at $399",
      popular: true,
    },
    {
      id: "sales-reports",
      name: "Sales Reports",
      description:
        "Comprehensive sales reporting and analytics to track performance and identify growth opportunities.",
      icon: "📊",
      category: "reports",
      color: "from-orange-400 to-orange-500",
      features: [
        "Daily sales reports",
        "Performance analytics",
        "Trend analysis",
        "Export capabilities",
        "Custom metrics",
      ],
      duration: "2-4 days",
      price: "Starting at $349",
      popular: false,
    },
  ]

  const filteredServices =
    activeCategory === "all" ? allServices : allServices.filter((service) => service.category === activeCategory)

  const stats = [
    { number: "500+", label: "Restaurants Served", icon: "🏪", color: "from-orange-500 to-orange-600" },
    { number: "98%", label: "Client Satisfaction", icon: "😊", color: "from-amber-500 to-amber-600" },
    { number: "24/7", label: "Support Available", icon: "🔧", color: "from-red-500 to-red-600" },
    { number: "15min", label: "Average Response Time", icon: "⏰", color: "from-yellow-500 to-yellow-600" },
  ]

  return (
    <div className="bg-white overflow-hidden">
      
      <section className="relative bg-gradient-to-br from-orange-500 via-red-500 to-amber-600 text-white py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="mb-8 flex justify-center">
              <div className="relative w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center animate-float">
                <span className="text-4xl">🔧</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Professional
              <span className="block bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-3xl mx-auto leading-relaxed">
              Essential digital tools for modern restaurants - Website Templates, QR Code Generator, Bill Generator,
              Reservation System, and Sales Reports.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#services-grid"
                className="group bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                Explore Services
              </a>
              <Link
                href="/contact"
                className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300 transform hover:scale-105"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Proven Results for
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Restaurants
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by hundreds of restaurants to deliver essential digital tools and services
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group observe-me opacity-0"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center text-2xl text-white mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-600 group-hover:text-orange-600 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section id="services-grid" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Essential
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Digital Services
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to digitize and optimize your restaurant operations
            </p>
          </div>

          
          <div className="flex flex-wrap justify-center gap-4 mb-12 observe-me">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category.id
                    ? "bg-orange-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span>{category.label}</span>
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">{category.count}</span>
              </button>
            ))}
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div
                key={service.id}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl border-2 transition-all duration-500 transform hover:-translate-y-2 group opacity-0 observe-me ${
                  service.popular ? "border-orange-200 ring-1 ring-orange-100" : "border-gray-100"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {service.popular && (
                  <div className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-t-2xl text-center">
                    POPULAR
                  </div>
                )}
                <div className="p-6">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center text-2xl text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>

                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Key Features:</p>
                    <ul className="space-y-1">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-center">
                          <span className="text-orange-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-500">Starting at</p>
                      <p className="text-lg font-bold text-orange-600">{service.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Setup time</p>
                      <p className="text-sm font-semibold text-gray-700">{service.duration}</p>
                    </div>
                  </div>

                  <button className="w-full mt-4 bg-orange-600 text-white py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-orange-100 mb-8">Let's discuss which services are right for your restaurant.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  )
}
