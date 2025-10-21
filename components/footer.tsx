"use client"
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background border-t border-foreground/20">
      <div className="section-container py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <div className="w-32 h-32 relative rounded-md bg-white/5 p-1">
                <Image src="/ExelEdge-removebg-preview.png" alt="ExelEdge" fill className="object-contain" />
              </div>
              
            </div>
            <p className="text-sm text-background/70 mb-4">
              Unlock your potential with expert student consulting services.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/exeledge/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["About Us", "Universities", "Services", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              {["University Selection", "Visa Guidance", "Scholarship Help", "Career Counseling"].map((service) => (
                <li key={service}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-background/70">
                  <p>Thodupuzha, Kerala</p>
                  <p>Kochi, Kerala</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a
                  href="https://wa.me/8113990277"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  +91 8113990277
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a
                  href="mailto:info@exeledge.com"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  info@exeledge.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/70">© 2025 ExelEdge Consultancy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
