import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function MadhuPortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-indigo-800 to-sky-900 text-gray-100 font-serif antialiased">
      <header className="max-w-5xl mx-auto p-6 md:p-12">
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <img
              src="/profile.jpg"
              alt="Madhu Killari"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-yellow-300 shadow-md object-cover"
            />
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Madhu Killari</h1>
              <p className="mt-1 text-sm md:text-base text-gray-200">Programmatic Advertising Specialist • Digital Media & Analytics</p>
            </div>
          </div>
          <nav className="space-x-4 text-sm text-gray-200">
            <a href="#about" className="hover:text-yellow-300 transition">About</a>
            <a href="#experience" className="hover:text-yellow-300 transition">Experience</a>
            <a href="#skills" className="hover:text-yellow-300 transition">Skills</a>
            <a href="#education" className="hover:text-yellow-300 transition">Education</a>
            <a href="#contact" className="hover:text-yellow-300 transition">Contact</a>
          </nav>
        </motion.div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-24">
        <motion.section
          className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-lg p-8 md:p-12 -mt-6 text-white"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="md:flex md:items-center md:gap-8">
            <motion.div className="flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <h2 className="text-2xl md:text-3xl font-bold">I help publishers and advertisers get campaigns running — and keep them running.</h2>
              <p className="mt-4 leading-relaxed text-gray-100">Customer-focused digital advertising professional with hands-on experience in Google Ad Manager, Google Ads and programmatic workflows.</p>

              <div className="mt-6 flex gap-3">
                <a href="#contact" className="inline-block rounded-lg border border-transparent bg-white/20 backdrop-blur-md px-4 py-2 text-white font-medium hover:bg-white/30 transition">Get in touch</a>
                <a href="#experience" className="inline-block rounded-lg px-4 py-2 text-sm border border-white/20 hover:bg-white/10 transition">View experience</a>
              </div>

              <ul className="mt-6 text-sm space-y-1">
                <li><strong>Email:</strong> <a href="mailto:madhukillari2001@gmail.com" className="text-yellow-300 hover:underline">madhukillari2001@gmail.com</a></li>
                <li><strong>Phone:</strong> <a href="tel:+917331123174" className="text-yellow-300 hover:underline">+91 73311 23174</a></li>
                <li><strong>Location:</strong> Hyderabad, India</li>
                <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/madhu-killari-709875263" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:underline">madhu-killari</a></li>
              </ul>
            </motion.div>

            <motion.div
              className="mt-8 md:mt-0 md:w-64 md:flex-shrink-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 120 }}
            >
              <img
                src="/profile.jpg"
                alt="Madhu Killari"
                className="w-64 h-64 rounded-full object-cover border-4 border-white shadow-lg"
              />
            </motion.div>
          </div>
        </motion.section>

        <motion.section id="contact" className="mt-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <h3 className="text-xl font-semibold text-yellow-300">Contact</h3>
          <div className="mt-3 bg-white/10 rounded-xl shadow-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 backdrop-blur-md">
            <div className="flex flex-col gap-2 text-sm text-gray-100">
              <a href="mailto:madhukillari2001@gmail.com" className="flex items-center gap-2 hover:text-yellow-300"><Mail size={16}/> madhukillari2001@gmail.com</a>
              <a href="tel:+917331123174" className="flex items-center gap-2 hover:text-yellow-300"><Phone size={16}/> +91 73311 23174</a>
              <a href="https://www.linkedin.com/in/madhu-killari-709875263" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-yellow-300"><Linkedin size={16}/> LinkedIn Profile</a>
            </div>
            <div className="flex gap-3">
              <a href="/resume.pdf" download className="inline-block rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/20 transition">Download resume</a>
              <a href="mailto:madhukillari2001@gmail.com" className="inline-block rounded-lg bg-yellow-400 px-4 py-2 text-sm text-black font-semibold hover:bg-yellow-300 transition">Email me</a>
            </div>
          </div>
        </motion.section>

        <footer className="mt-12 text-center text-sm text-gray-300">© {new Date().getFullYear()} Madhu Killari — Built with ❤️</footer>
      </main>
    </div>
  );
}