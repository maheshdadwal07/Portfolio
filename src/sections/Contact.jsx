import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowUpRight, Check, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const Contact = () => {
  const { personalInfo } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [statusMsg, setStatusMsg] = useState('Message sent successfully.');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const checkRateLimit = () => {
    const now = Date.now();
    const storedReqs = JSON.parse(localStorage.getItem('contact_reqs') || '[]');
    const recentReqs = storedReqs.filter((time) => now - time < 60000);

    if (recentReqs.length >= 3) {
      return false;
    }

    recentReqs.push(now);
    localStorage.setItem('contact_reqs', JSON.stringify(recentReqs));
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!checkRateLimit()) {
      setStatusMsg('Too many requests. Please wait a minute.');
      setIsError(true);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3500);
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          toEmail: personalInfo.email,
        }),
      });

      if (res.ok) {
        setStatusMsg('Message sent successfully. I will reply soon.');
        setIsError(false);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        const errorData = await res.json();
        console.error(errorData);
        setStatusMsg('Failed to send message. Please try emailing directly.');
        setIsError(true);
      }
    } catch (err) {
      console.error(err);
      setStatusMsg('Error connecting to server. Please try again.');
      setIsError(true);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4500);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full py-24 lg:py-32 border-t border-white/[0.06] bg-[#0C0C0C]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div {...fadeUp(0)} className="mb-14">
          <div className="section-eyebrow mb-4">
            <span className="text-[#D71920]">07</span>
            <span>Contact</span>
          </div>
          <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F5F5]">
            Let&apos;s build something worth shipping
            <span className="text-[#D71920]">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Contact Channels */}
          <motion.div {...fadeUp(0.08)} className="lg:col-span-5">
            <p className="text-[0.96rem] text-[#A1A1AA] leading-[1.78] max-w-[420px]">
              Open to software engineering internships, full-stack opportunities, and meaningful collaborations. Whether you have a role or a project in mind, I respond to every message.
            </p>

            <div className="mt-9 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center justify-between gap-4 py-4 text-[0.9rem] text-[#D4D4D8] hover:text-[#F5F5F5] transition-colors"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <Mail size={16} className="text-[#D71920] shrink-0" />
                  <span className="truncate">{personalInfo.email}</span>
                </span>
                <ArrowUpRight size={15} className="text-[#71717A] group-hover:text-[#D71920] shrink-0 transition-colors" />
              </a>

              {personalInfo.phone && (
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="group flex items-center justify-between gap-4 py-4 text-[0.9rem] text-[#D4D4D8] hover:text-[#F5F5F5] transition-colors"
                >
                  <span className="flex items-center gap-3.5">
                    <Phone size={16} className="text-[#D71920] shrink-0" />
                    <span>{personalInfo.phone}</span>
                  </span>
                  <ArrowUpRight size={15} className="text-[#71717A] group-hover:text-[#D71920] shrink-0 transition-colors" />
                </a>
              )}

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 text-[0.9rem] text-[#D4D4D8] hover:text-[#F5F5F5] transition-colors"
              >
                <span className="flex items-center gap-3.5">
                  <FaLinkedinIn size={15} className="text-[#D71920] shrink-0" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight size={15} className="text-[#71717A] group-hover:text-[#D71920] shrink-0 transition-colors" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 text-[0.9rem] text-[#D4D4D8] hover:text-[#F5F5F5] transition-colors"
              >
                <span className="flex items-center gap-3.5">
                  <FaGithub size={15} className="text-[#D71920] shrink-0" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight size={15} className="text-[#71717A] group-hover:text-[#D71920] shrink-0 transition-colors" />
              </a>

              <div className="flex items-center gap-3.5 py-4 text-[0.88rem] text-[#71717A]">
                <MapPin size={16} className="text-[#D71920] shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Minimalist Form */}
          <motion.div {...fadeUp(0.14)} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-[#090909] border border-white/[0.08] p-6 sm:p-9 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[0.68rem] tracking-[0.18em] uppercase text-[#71717A] mb-2.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    minLength={2}
                    maxLength={50}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-transparent border-0 border-b border-white/15 focus:border-[#D71920] py-2.5 text-[0.94rem] text-[#F5F5F5] placeholder:text-[#52525B] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[0.68rem] tracking-[0.18em] uppercase text-[#71717A] mb-2.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full bg-transparent border-0 border-b border-white/15 focus:border-[#D71920] py-2.5 text-[0.94rem] text-[#F5F5F5] placeholder:text-[#52525B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[0.68rem] tracking-[0.18em] uppercase text-[#71717A] mb-2.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  maxLength={500}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your role, project, or idea..."
                  className="w-full bg-transparent border-0 border-b border-white/15 focus:border-[#D71920] py-2.5 text-[0.94rem] text-[#F5F5F5] placeholder:text-[#52525B] focus:outline-none transition-colors resize-y min-h-[110px]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="btn-pill-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                <span className="font-mono text-[0.68rem] text-[#71717A]">
                  Typical response within 24 hours
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Minimal Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 left-6 sm:left-auto z-[9999] bg-[#141414] border px-5 py-3.5 text-[0.84rem] flex items-center gap-2.5 shadow-2xl transition-all duration-300 ${
          isError
            ? 'border-[#D71920] text-[#F5F5F5]'
            : 'border-white/15 text-[#F5F5F5]'
        } ${
          submitted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        {isError ? (
          <AlertCircle size={16} className="text-[#D71920] shrink-0" />
        ) : (
          <Check size={16} className="text-[#D71920] shrink-0" />
        )}
        <span>{statusMsg}</span>
      </div>
    </section>
  );
};

export default Contact;
