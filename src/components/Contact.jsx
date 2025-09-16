import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import socialsData from "../data/socials.json";
import { backgrounds } from "../styles/backgrounds";

const Contact = () => {
  // --- FORM STATE MANAGEMENT ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // --- PASTE YOUR WEB3FORMS ACCESS KEY HERE ---
  const accessKey = "be3c2d50-b055-47ac-a0ef-96ed62a712f1";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult(null); // Reset result on new submission

    const formData = new FormData(event.target);
    formData.append("access_key", accessKey);
    formData.append("subject", "New Contact Form Submission from Portfolio"); // Optional: Add a subject
    formData.append("from_name", "My Portfolio"); // Optional: Change sender name

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        event.target.reset(); // Clear form fields
      } else {
        console.error("Error from Web3Forms:", data);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setResult("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
      // Hide the result message after 5 seconds
      setTimeout(() => {
        setResult(null);
      }, 5000);
    }
  };

  return (
    <section id="contact" className={`py-20 px-4 text-white ${backgrounds.secondary}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-3">Contact Me</h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold">Get in Touch</h3>
            <p className="text-gray-300">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Mail size={20} className="text-purple-400" />
                <a href={`mailto:${socialsData.email}`} className="hover:text-purple-300 transition-colors">
                  {socialsData.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <MapPin size={20} className="text-purple-400" />
                <span>West Godavari, Andhra Pradesh, India</span>
              </div>
            </div>
          </motion.div>

          {/* --- UPDATED FORM --- */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-900/50 p-8 rounded-xl border border-purple-800/50"
            >
              <input
                type="text"
                name="name" // Required for submission
                placeholder="Your Name"
                required
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="email"
                name="email" // Required for submission
                placeholder="Your Email"
                required
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <textarea
                name="message" // Required for submission
                placeholder="Your Message"
                rows="5"
                required
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500"
              ></textarea>
              <button
                type="submit"
                disabled={isSubmitting} // Disable button during submission
                className="w-full px-6 py-3 bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors duration-300 font-semibold disabled:bg-purple-800 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              {result && (
                <p className="text-center mt-4 text-sm text-gray-300">{result}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;