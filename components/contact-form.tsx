"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, User, MessageSquare } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create WhatsApp message
    const message = `Hello! I'm interested in your study abroad services.\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/8113990277?text=${encodedMessage}`

    // Open WhatsApp
    window.open(whatsappUrl, "_blank")

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    })
    setIsSubmitting(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 4000)
  }

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="section-container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Get in touch</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Questions about studying abroad? Let's chat — we typically reply within a day.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/60 backdrop-blur rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-start gap-4 mb-3">
                <div className="p-3 rounded-lg bg-gradient-to-br from-black to-gray-700 text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Phone</h4>
                  <a href="https://wa.me/8113990277" target="_blank" rel="noreferrer" className="text-sm text-gray-600 hover:text-gray-900">+91 8113990277</a>
                </div>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-start gap-4 mb-3">
                <div className="p-3 rounded-lg bg-gradient-to-br from-black to-gray-700 text-white">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Email</h4>
                  <a href="mailto:info@exeledge.com" className="text-sm text-gray-600 hover:text-gray-900">info@exeledge.com</a>
                </div>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-start gap-4 mb-3">
                <div className="p-3 rounded-lg bg-gradient-to-br from-black to-gray-700 text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Location</h4>
                  <p className="text-sm text-gray-600">Thodupuzha &amp; Kochi, Kerala</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative">
                  <label htmlFor="name" className="sr-only">Full name</label>
                  <div className="absolute left-3 top-3 text-gray-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="pl-11 pr-4 py-3 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    placeholder="Full name"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="email" className="sr-only">Email</label>
                  <div className="absolute left-3 top-3 text-gray-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="pl-11 pr-4 py-3 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    placeholder="Email address"
                  />
                </div>
              </div>

              <div className="relative">
                <label htmlFor="phone" className="sr-only">Phone</label>
                <div className="absolute left-3 top-3 text-gray-400">
                  <Phone className="w-5 h-5" />
                </div>
                <input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="pl-11 pr-4 py-3 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Phone number"
                />
              </div>

              <div className="relative">
                <label htmlFor="message" className="sr-only">Message</label>
                <div className="absolute left-3 top-3 text-gray-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="pl-11 pr-4 py-3 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                  placeholder="Tell us about your study abroad plans"
                />
              </div>

              <div className="flex items-center gap-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-black hover:bg-gray-800 text-white py-2 px-4 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send via WhatsApp"}
                </Button>

                <p className="text-sm text-gray-500">Or choose a time for a free consult and we'll call you.</p>
              </div>
            </form>

            {showSuccess && (
              <div className="mt-4 p-3 rounded-md bg-green-50 border border-green-100 text-green-800 text-sm">Message sent! We'll contact you shortly.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
