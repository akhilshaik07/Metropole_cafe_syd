"use client"

import { motion } from "framer-motion"
import { Phone, MapPin, Clock, Mail } from "lucide-react"

export default function Contact() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Visit Us</h2>
          <p className="text-lg text-foreground/70 text-balance">
            Located in the heart of Sydney's historic Queen Victoria Building
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone */}
          <motion.a
            href="tel:+61292671122"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="glass-panel p-6 rounded-lg hover:border-accent text-center hover:bg-accent/5 transition-all"
          >
            <Phone className="mx-auto mb-4 text-accent" size={32} />
            <h3 className="font-serif font-bold text-foreground mb-2">Call</h3>
            <p className="text-foreground/80">+61 2 9267 1122</p>
          </motion.a>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="glass-panel p-6 rounded-lg hover:border-accent text-center hover:bg-accent/5 transition-all"
          >
            <MapPin className="mx-auto mb-4 text-accent" size={32} />
            <h3 className="font-serif font-bold text-foreground mb-2">Location</h3>
            <p className="text-foreground/80 text-sm">
              Kiosk 56, GF
              <br />
              Queen Victoria Building
              <br />
              455 George St, Sydney NSW 2000
            </p>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-panel p-6 rounded-lg hover:border-accent text-center hover:bg-accent/5 transition-all"
          >
            <Clock className="mx-auto mb-4 text-accent" size={32} />
            <h3 className="font-serif font-bold text-foreground mb-2">Hours</h3>
            <p className="text-foreground/80 text-sm">
              Open Daily
              <br />
              Until 6 PM
            </p>
          </motion.div>

          {/* Email */}
          <motion.a
            href="mailto:info@metropolecafe.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="glass-panel p-6 rounded-lg hover:border-accent text-center hover:bg-accent/5 transition-all"
          >
            <Mail className="mx-auto mb-4 text-accent" size={32} />
            <h3 className="font-serif font-bold text-foreground mb-2">Email</h3>
            <p className="text-foreground/80 text-sm">info@metropolecafe.com</p>
          </motion.a>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 space-y-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.08em] text-foreground/60">Visit our flagship</p>
              <p className="font-serif text-xl text-foreground">
                Metropole Café, Kiosk 56, Ground Floor, 455 George St, Sydney NSW 2000
              </p>
              <p className="text-foreground/70">Inside the Queen Victoria Building</p>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Metropole+Caf%C3%A9+Kiosk+56+Queen+Victoria+Building+455+George+St+Sydney+NSW+2000"
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20 hover:bg-secondary transition-colors"
            >
              Get directions
            </a>
          </div>
          <div className="map-frame shadow-xl shadow-primary/10">
            <iframe
              title="Metropole Café on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.498782573193!2d151.205426875678!3d-33.87100407323465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae424b3cb137%3A0xeffbc6e427a07e3e!2sMetropole%20Caf%C3%A9!5e0!3m2!1sen!2sau!4v1702287659820!5m2!1sen!2sau"
              width="100%"
              height="420"
              loading="lazy"
              allowFullScreen
              style={{ border: "0", borderRadius: "12px" }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
