"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)
  const statsRef = useRef(null)
  const featuresRef = useRef(null)

  useEffect(() => {
    setIsVisible(true)

    const testimonialInterval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(testimonialInterval)
  }, [])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
        }
      })
    }, observerOptions)

    const observedElements = document.querySelectorAll(".observe-me")
    observedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index)
  }

  const features = [
    {
      name: "Menu Management",
      description:
        "Create and manage your digital menu with real-time updates and pricing. Easy to update and organize your offerings.",
      icon: "📋",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      image: "📱",
    },
    {
      name: "Template Builder",
      description:
        "Create beautiful website templates for your restaurant with drag-and-drop functionality and responsive designs.",
      icon: "🎨",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      image: "💻",
    },
    {
      name: "QR Generator",
      description:
        "Generate custom QR codes for digital menus, table ordering, and promotional campaigns with analytics tracking.",
      icon: "🔲",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      image: "📊",
    },
    {
      name: "Billing System",
      description:
        "Smart bill generation with QR integration, digital receipts, payment processing, and tax calculations.",
      icon: "🧾",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      image: "💳",
    },
    {
      name: "Reservation System",
      description: "Complete online reservation management with table booking, waitlist, and customer notifications.",
      icon: "📅",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      image: "🪑",
    },
  ]

  const stats = [
    { label: "Restaurants Using Our Platform", value: "500+", delay: "100" },
    { label: "Orders Processed Daily", value: "10,000+", delay: "200" },
    { label: "Customer Satisfaction", value: "98%", delay: "300" },
    { label: "Time Saved Weekly", value: "15+ hours", delay: "400" },
  ]

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Owner, Bistro Modern",
      content:
        "The QR Generator and Billing System revolutionized our operations. Orders are 40% faster and customer satisfaction has never been higher!",
      avatar: "👩‍💼",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Manager, Taqueria Central",
      content:
        "Menu Management and Reservation System saved us thousands in reduced waste and improved table turnover by 60%.",
      avatar: "👨‍💼",
      rating: 5,
    },
    {
      name: "Emily Watson",
      role: "CEO, Urban Eats Group",
      content:
        "From Template Builder to Billing System, this platform does it all. Our efficiency improved by 60% across all locations.",
      avatar: "👩‍💼",
      rating: 5,
    },
  ]

  const faqs = [
    {
      question: "How long does setup take?",
      answer:
        "Most restaurants are up and running within 24 hours. Our team handles the technical setup while you focus on your business.",
    },
    {
      question: "Do you offer training?",
      answer:
        "Yes! We provide comprehensive training for your team, including video tutorials, documentation, and live support sessions.",
    },
    {
      question: "What about customer support?",
      answer:
        "We offer 24/7 customer support via email, phone, and live chat. Our average response time is under 2 hours.",
    },
    {
      question: "Can I customize the features?",
      answer: "All our services are customizable to match your brand and specific operational needs.",
    },
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
        ★
      </span>
    ))
  }

  return (
    <div className="bg-white overflow-hidden">
      
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-500 via-red-500 to-amber-600 text-white overflow-hidden">
        
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 left-0 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            
            <div className="mb-8 flex justify-center">
              <div className="relative w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center animate-float">
                <span className="text-4xl">🍽️</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Restaurant Management
              <span className="block bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Made Simple
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-3xl mx-auto leading-relaxed">
              Essential tools for modern restaurants: Menu Management, Template Builder, QR Generator, Billing System,
              and Reservation System.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="group bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                <span className="flex items-center">
                  Start Free Trial
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    ></path>
                  </svg>
                </span>
              </Link>
              <Link
                href="/services"
                className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300 transform hover:scale-105"
              >
                View Live Demo
              </Link>
            </div>

            
            <div className="mt-12 flex flex-col items-center">
              <p className="text-orange-200 mb-4">Trusted by 500+ restaurants worldwide</p>
              <div className="flex flex-wrap justify-center gap-6 opacity-80">
                {["⭐️⭐️⭐️⭐️⭐️", "🏆 Top Rated", "💯 Recommended"].map((badge, index) => (
                  <span key={index} className="text-sm bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      
      <section ref={statsRef} className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group observe-me" style={{ animationDelay: `${stat.delay}ms` }}>
                <div className="relative inline-block">
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="absolute -inset-2 bg-orange-100 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
                <div className="text-sm md:text-base text-gray-600 group-hover:text-orange-600 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section ref={featuresRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Essential Restaurant
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Management Tools
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to digitize and optimize your restaurant operations with our 5 core services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-orange-200 transition-all duration-500 transform hover:-translate-y-2 observe-me"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                
                <div className="relative overflow-hidden rounded-xl mb-6 h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-6xl">{feature.image}</span>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                  {feature.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="text-orange-600 font-semibold group-hover:underline cursor-pointer flex items-center">
                    Learn more
                    <svg
                      className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Loved by
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Restaurant Owners
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our customers have to say about our 5 essential services.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 observe-me"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">{renderStars(testimonial.rating)}</div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 observe-me cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  <span className="text-2xl text-orange-600">{activeFAQ === index ? "−" : "+"}</span>
                </div>
                {activeFAQ === index && <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Restaurant?</h2>
          <p className="text-xl text-orange-100 mb-8">
            Join hundreds of restaurants already using our platform to streamline operations.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}
