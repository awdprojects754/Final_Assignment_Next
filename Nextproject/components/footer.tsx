"use client"

import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { name: "Features", href: "/features" },
      { name: "Services", href: "/services" },
      { name: "Pricing", href: "/contact" },
      { name: "FAQ", href: "/contact" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/contact" },
      { name: "Contact", href: "/contact" },
      { name: "Blog", href: "/" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/" },
      { name: "Terms of Service", href: "/" },
      { name: "Cookie Policy", href: "/" },
    ],
    social: [
      { name: "Twitter", href: "#", icon: "𝕏" },
      { name: "Facebook", href: "#", icon: "f" },
      { name: "LinkedIn", href: "#", icon: "in" },
      { name: "Instagram", href: "#", icon: "📷" },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🍽️</span>
              <span className="text-xl font-bold">RestaurantPro</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4 max-w-sm">
              Essential tools for modern restaurants: Menu Management, QR Generator, Billing System, Reservation System,
              and more.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors"
                  aria-label={item.name}
                >
                  <span className="text-sm">{item.icon}</span>
                </a>
              ))}
            </div>
          </div>

          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© {currentYear} RestaurantPro. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">Built with ❤️ for restaurant owners everywhere</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
