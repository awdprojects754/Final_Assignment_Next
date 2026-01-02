"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function About() {
  const [activeTab, setActiveTab] = useState("story")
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

  const stats = [
    { number: "500+", label: "Restaurants Transformed", icon: "🏪", color: "from-blue-500 to-blue-600" },
    { number: "10K+", label: "Daily Orders Processed", icon: "📦", color: "from-green-500 to-green-600" },
    { number: "98%", label: "Customer Satisfaction", icon: "⭐", color: "from-yellow-500 to-yellow-600" },
    { number: "15+", label: "Hours Saved Weekly", icon: "⏰", color: "from-purple-500 to-purple-600" },
    { number: "50+", label: "Team Members", icon: "👥", color: "from-red-500 to-red-600" },
    { number: "25+", label: "Countries Served", icon: "🌍", color: "from-indigo-500 to-indigo-600" },
  ]

  const values = [
    {
      icon: "🎯",
      title: "Customer First",
      description: "Everything we build is designed to solve real problems for restaurant owners.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: "🚀",
      title: "Innovation",
      description: "We constantly evolve our platform with the latest technology and features.",
      color: "from-green-500 to-green-600",
    },
    {
      icon: "🤝",
      title: "Partnership",
      description: "We work closely with our customers to ensure their success is our success.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: "💡",
      title: "Excellence",
      description: "We strive for excellence in every feature, every update, every interaction.",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: "🔒",
      title: "Security",
      description: "Your data security and privacy are our top priorities.",
      color: "from-teal-500 to-teal-600",
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We build solutions that help restaurants reduce waste and operate sustainably.",
      color: "from-emerald-500 to-emerald-600",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      bio: "Former restaurant owner with 15+ years in hospitality industry.",
      image: "👩‍💼",
    },
    {
      name: "Mike Chen",
      role: "CTO",
      bio: "Tech entrepreneur with a background in scalable SaaS platforms.",
      image: "👨‍💻",
    },
    {
      name: "Emma Davis",
      role: "Head of Product",
      bio: "Product manager with expertise in SaaS solutions for SMEs.",
      image: "👩‍🎨",
    },
  ]

  const tabs = [
    { id: "story", label: "Our Story", icon: "📖" },
    { id: "mission", label: "Mission & Vision", icon: "🎯" },
    { id: "values", label: "Our Values", icon: "💎" },
    { id: "team", label: "Meet the Team", icon: "👥" },
  ]

  return (
    <div className="bg-white overflow-hidden">
      
      <section className="relative bg-gradient-to-br from-orange-600 via-orange-700 to-red-800 text-white py-32 overflow-hidden">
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
                <span className="text-4xl">🍽️</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              About
              <span className="block bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                RestaurantPro
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-3xl mx-auto leading-relaxed">
              We're revolutionizing the restaurant industry through innovative technology solutions that empower owners
              and delight customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                Join Our Journey
              </Link>
              <Link
                href="/features"
                className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300 transform hover:scale-105"
              >
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 observe-me">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              By The
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Numbers
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our impact in the restaurant industry speaks for itself
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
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
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 group-hover:text-orange-600 transition-colors duration-300 leading-relaxed">
                  {stat.label}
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
              Our Journey of
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Innovation
              </span>
            </h2>
          </div>

          
          <div className="flex flex-wrap justify-center gap-4 mb-12 observe-me">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeTab === tab.id
                    ? "bg-orange-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 observe-me">
            {activeTab === "story" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Humble Beginnings</h3>
                  <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                    <p>
                      RestaurantPro was born from a simple observation: while technology has transformed many
                      industries, most restaurants still rely on outdated, disconnected systems to manage their
                      operations.
                    </p>
                    <p>
                      Our founder, Sarah Johnson, experienced these challenges firsthand while running her own
                      restaurant. She saw how manual processes were holding back restaurant owners from focusing on what
                      they do best.
                    </p>
                    <p>
                      Today, RestaurantPro brings together everything a restaurant needs into one seamless platform.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white text-center transform hover:scale-105 transition-transform duration-500">
                    <div className="text-6xl mb-4">🍽️</div>
                    <h4 className="text-2xl font-bold mb-2">From Restaurant to Tech</h4>
                    <p className="text-orange-100">Built by restaurant owners, for restaurant owners</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "mission" && (
              <div className="text-center max-w-4xl mx-auto">
                <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Mission & Vision</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  <div className="bg-orange-50 rounded-2xl p-8">
                    <div className="text-4xl mb-4">🎯</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h4>
                    <p className="text-gray-600 leading-relaxed">
                      To empower every restaurant with intuitive technology that simplifies operations, enhances
                      customer experiences, and drives sustainable growth.
                    </p>
                  </div>
                  <div className="bg-blue-50 rounded-2xl p-8">
                    <div className="text-4xl mb-4">🔭</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h4>
                    <p className="text-gray-600 leading-relaxed">
                      To be the world's most trusted restaurant management platform, enabling restaurants of all sizes
                      to thrive in the digital age.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "values" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
                  >
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center text-2xl text-white mb-4`}
                    >
                      {value.icon}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "team" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {team.map((member, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center text-4xl text-white mb-4 mx-auto">
                      {member.image}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
                    <p className="text-orange-600 font-semibold mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Want to Join Our Team?</h2>
          <p className="text-xl text-orange-100 mb-8">
            We're always looking for talented individuals passionate about transforming the restaurant industry.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
