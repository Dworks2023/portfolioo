import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Send, Mail, Phone, MapPin, CheckCircle, XCircle } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

/**
 * CONTACT SECTION  ─────────────────────────────────────────────
 * No extra dependencies required.
 * Just replace YOUR_FORMSPREE_FORM_ID with the actual ID
 * from your Formspree dashboard.
 * ──────────────────────────────────────────────────────────────
 */

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_FORM_ID";

const ContactSection: React.FC = () => {
  const { theme } = useTheme();

  /* ───────────── Parallax heading fade/slide */
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100]);

  /* ───────────── Form state */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const data: any = await res.json().catch(() => null);
        setError(
          data?.errors?.[0]?.message ||
            "Something went wrong. Please try again later."
        );
      }
    } catch {
      setError("Network error – please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ───────────── JSX */
  return (
    <div
      ref={containerRef}
      className="min-h-screen py-20 relative"
      aria-labelledby="contact-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 from-slate-50 via-blue-50 to-slate-100" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(${
              theme === "dark" ? "#a5b4fc" : "#3b82f6"
            } 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <motion.div
        style={{ opacity, y }}
        className="container mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2
            id="contact-heading"
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
          >
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Have a project in mind or want to chat? Let&apos;s connect!
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* ─────────── Form card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl shadow-xl backdrop-blur-md ${
              theme === "dark"
                ? "bg-slate-800/70 border border-slate-700"
                : "bg-white/90 border border-slate-200"
            }`}
          >
            {isSuccess ? (
              /* Success state */
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="h-full flex flex-col items-center justify-center text-center py-10"
              >
                <div className="mb-6 text-green-500 dark:text-green-400">
                  <CheckCircle size={64} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Message Sent!
                </h3>
                <p className="text-slate-700 dark:text-slate-300 mb-8 max-w-md">
                  Thank you for interest. Your message has been sent sucessfully!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-colors"
                >
                  Send Another Message
                </motion.button>
              </motion.div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Send a Message
                </h3>

                {/* Global error */}
                {error && (
                  <div className="mb-6 flex items-center text-red-600 dark:text-red-400 text-sm">
                    <XCircle size={18} className="mr-2" />
                    {error}
                  </div>
                )}

                <div className="space-y-6">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-offset-2 transition-colors ${
                          theme === "dark"
                            ? "bg-slate-700/50 border-slate-600 text-white focus:ring-blue-500 focus:border-blue-500"
                            : "bg-white border-slate-300 text-slate-900 focus:ring-blue-500 focus:border-blue-500"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-offset-2 transition-colors ${
                          theme === "dark"
                            ? "bg-slate-700/50 border-slate-600 text-white focus:ring-blue-500 focus:border-blue-500"
                            : "bg-white border-slate-300 text-slate-900 focus:ring-blue-500 focus:border-blue-500"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-offset-2 transition-colors ${
                        theme === "dark"
                          ? "bg-slate-700/50 border-slate-600 text-white focus:ring-blue-500 focus:border-blue-500"
                          : "bg-white border-slate-300 text-slate-900 focus:ring-blue-500 focus:border-blue-500"
                      }`}
                    >
                      <option value="">Select a subject</option>
                      <option value="Project Inquiry">Project Inquiry</option>
                      <option value="Job Opportunity">Job Opportunity</option>
                      <option value="Collaboration">Collaboration</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-offset-2 transition-colors ${
                        theme === "dark"
                          ? "bg-slate-700/50 border-slate-600 text-white focus:ring-blue-500 focus:border-blue-500"
                          : "bg-white border-slate-300 text-slate-900 focus:ring-blue-500 focus:border-blue-500"
                      }`}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg shadow-lg transition-colors flex items-center justify-center"
                  >
                    <Send size={18} className="mr-2" />
                    {isSubmitting ? "Sending…" : "Send Message"}
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>

          {/* ─────────── Contact Info / Availability */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact details */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Email */}
                <motion.div
                  className="flex items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`p-3 rounded-full mr-4 ${
                      theme === "dark" ? "bg-indigo-900/50" : "bg-indigo-100"
                    }`}
                  >
                    <Mail
                      size={24}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:sangi.a@northeastern.edu"
                      className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      sangi.a@northeastern.edu
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  className="flex items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`p-3 rounded-full mr-4 ${
                      theme === "dark" ? "bg-indigo-900/50" : "bg-indigo-100"
                    }`}
                  >
                    <Phone
                      size={24}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
                      Phone
                    </h4>
                    <a
                      href="tel:+1 857-423-6155"
                      className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      +1 857-423-6155
                    </a>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  className="flex items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`p-3 rounded-full mr-4 ${
                      theme === "dark" ? "bg-indigo-900/50" : "bg-indigo-100"
                    }`}
                  >
                    <MapPin
                      size={24}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
                      Location
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300">
                      United States
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Availability */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Available For
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {[
                  "Freelance Projects",
                  "Full-Time Positions",
                  "Speaking Engagements",
                  "Consulting",
                ].map((item, idx) => (
                  <motion.div
                    key={item}
                    className={`p-4 rounded-xl ${
                      theme === "dark"
                        ? "bg-slate-800/70 border border-slate-700"
                        : "bg-white/90 border border-slate-200"
                    }`}
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 20px -5px rgba(0,0,0,0.1)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-center">
                      <span className="text-blue-600 dark:text-blue-400">✓</span>
                      <span className="ml-2 text-slate-800 dark:text-slate-200 font-medium">
                        {item}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactSection;
