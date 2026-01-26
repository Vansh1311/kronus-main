import React, { useState } from "react";
import { Send } from "lucide-react";
import assets from "../assets";

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!values.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) e.email = "Please enter a valid email.";
    if (!values.message.trim()) e.message = "Please enter a message.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("success");
      setValues({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-white py-20 pt-32 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT: Info / Image */}
          <div className="space-y-6">
            <h2 className="text-4xl font-extrabold text-gray-900">Contact <span className="text-amber-600">Kronus</span></h2>
            <p className="text-gray-600 text-lg">
              Have a question or want to discuss a project? Fill out the form and we'll get back to you shortly.
            </p>

            <div className="rounded-xl overflow-hidden">
              <img
                src={assets.background5}
                alt="Office"
                className="w-full h-auto rounded-lg object-cover shadow"
              />
            </div>

            <div className="pt-2">
              <p className="text-sm text-gray-700"><strong>Phone:</strong> +91 9324XXXXXX</p>
              <p className="text-sm text-gray-700"><strong>Email:</strong> info@kronus.com</p>
              <p className="text-sm text-gray-700"><strong>Address:</strong> 123 Kronus Park, City</p>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-8 w-full">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Send Us a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-700 mb-1">Full name</label>
                  <input
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "err-name" : undefined}
                  />
                  {errors.name && <p id="err-name" className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-700 mb-1">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "err-email" : undefined}
                  />
                  {errors.email && <p id="err-email" className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm text-gray-700 mb-1">Phone (optional)</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-300"
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "err-message" : undefined}
                  />
                  {errors.message && <p id="err-message" className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md font-medium transition disabled:opacity-60"
                    disabled={status === "sending"}
                  >
                    <Send size={16} />
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>

                  <div aria-live="polite" className="text-sm">
                    {status === "success" && <span className="text-green-600">Message sent. Thank you!</span>}
                    {status === "error" && <span className="text-red-600">Something went wrong. Try again.</span>}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
