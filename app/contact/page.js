"use client";

import Link from "next/link";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "",
    program: "",
    message: "",
    preferredTime: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        parentName: "",
        email: "",
        phone: "",
        childName: "",
        childAge: "",
        program: "",
        message: "",
        preferredTime: "",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">📞 (555) 123-4567</span>
            <span className="flex items-center gap-2">✉️ info@tinystars.com</span>
          </div>
          <div className="flex items-center gap-4">
            <span>⏰ Mon-Fri: 7AM - 6PM</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
              Licensed & Accredited
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 bg-white shadow-md z-50 border-b-2 border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">TS</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Tiny Stars Preschool</h1>
                <p className="text-xs text-gray-500">Nurturing Young Minds Since 2009</p>
              </div>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                About Us
              </Link>
              <Link href="/programs" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Programs
              </Link>
              <Link href="/admissions" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Admissions
              </Link>
              <Link href="/contact" className="text-purple-600 font-semibold">
                Contact
              </Link>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
                Schedule Tour
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4">
            <span className="text-6xl">📞</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We're here to help! Reach out to us and we'll respond as soon as possible
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-purple-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Schedule Your Visit</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours to schedule your
                personalized tour of Tiny Stars Preschool.
              </p>

              {submitted && (
                <div className="mb-6 bg-green-50 border-2 border-green-500 text-green-700 p-4 rounded-lg">
                  <p className="font-semibold">Thank you for your interest!</p>
                  <p className="text-sm">We'll contact you within 24 hours to schedule your visit.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Parent/Guardian Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Child's Name
                    </label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                      placeholder="Child's full name"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Child's Age
                    </label>
                    <input
                      type="text"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                      placeholder="e.g., 2.5 years"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Program of Interest
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    >
                      <option value="">Select a program</option>
                      <option value="playgroup">Playgroup (1.5-2.5 years)</option>
                      <option value="nursery">Nursery (2.5-3.5 years)</option>
                      <option value="junior-kg">Junior KG (3.5-4.5 years)</option>
                      <option value="senior-kg">Senior KG (4.5-6 years)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Preferred Visit Time
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select preferred time</option>
                    <option value="morning">Morning (9 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 3 PM)</option>
                    <option value="evening">Evening (3 PM - 6 PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Message / Questions
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="Tell us about any special requirements, questions, or how we can help..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all"
                >
                  Submit Request
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">📍</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Visit Us</h3>
                      <p className="opacity-90">
                        Tiny Stars Preschool<br />
                        123 Education Lane, Green Park<br />
                        New Delhi - 110016<br />
                        Near Hauz Khas Metro Station
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-3xl">📞</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Call Us</h3>
                      <p className="opacity-90">
                        Main Office: (555) 123-4567<br />
                        Admissions: (555) 123-4568<br />
                        Emergency: (555) 123-4569
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-3xl">✉️</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Email Us</h3>
                      <p className="opacity-90">
                        General: info@tinystars.com<br />
                        Admissions: admissions@tinystars.com<br />
                        Principal: principal@tinystars.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-3xl">⏰</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">School Hours</h3>
                      <p className="opacity-90">
                        Monday - Friday: 7:00 AM - 6:00 PM<br />
                        Saturday: 9:00 AM - 1:00 PM (Tours only)<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <Link href="/admissions">
                  <div className="bg-white rounded-xl shadow-lg p-6 text-center cursor-pointer hover:shadow-2xl transition-all border-2 border-purple-100">
                    <div className="text-4xl mb-2">📝</div>
                    <h3 className="font-bold text-gray-900">Apply Online</h3>
                    <p className="text-sm text-gray-600">Start enrollment</p>
                  </div>
                </Link>
                <div className="bg-white rounded-xl shadow-lg p-6 text-center cursor-pointer hover:shadow-2xl transition-all border-2 border-pink-100">
                  <div className="text-4xl mb-2">📱</div>
                  <h3 className="font-bold text-gray-900">WhatsApp</h3>
                  <p className="text-sm text-gray-600">Quick chat</p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-purple-100">
                <div className="relative h-64 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <p className="text-gray-700 font-semibold">Interactive Map</p>
                    <p className="text-sm text-gray-600">Google Maps integration would go here</p>
                  </div>
                </div>
                <div className="p-4 bg-gray-50">
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-800 font-semibold flex items-center justify-center gap-2"
                  >
                    <span>Open in Google Maps</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Visit Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What to Expect During Your Visit</h2>
            <p className="text-xl text-gray-600">Experience the Tiny Stars difference firsthand</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-5xl mb-4">🏫</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Facility Tour</h3>
              <p className="text-gray-600">
                Walk through our bright classrooms, outdoor play areas, activity rooms, and safety
                features. See where your child will learn and grow.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-5xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Meet the Teachers</h3>
              <p className="text-gray-600">
                Interact with our experienced educators, understand our teaching methodology, and
                discuss your child's individual needs and learning style.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">See Classes in Action</h3>
              <p className="text-gray-600">
                Observe live sessions (morning yoga, story time, or activities) to experience our
                unique blend of Indian values and modern education.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-5xl mb-4">🍱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sample Meal Menu</h3>
              <p className="text-gray-600">
                Review our weekly meal plans featuring nutritious Indian and continental options,
                and discuss any dietary requirements or preferences.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Q&A Session</h3>
              <p className="text-gray-600">
                Get all your questions answered about curriculum, fees, schedules, transportation,
                safety protocols, and anything else you'd like to know.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enrollment Guidance</h3>
              <p className="text-gray-600">
                Learn about the admission process, required documents, fee structure, and next
                steps to enroll your child at Tiny Stars.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials from Parents */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Parents Say</h2>
            <p className="text-xl text-gray-600">Hear from families who are part of our community</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  PS
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Priya Sharma</h3>
                  <div className="text-yellow-500 text-sm">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The perfect blend of modern education and Indian values. My daughter loves the daily
                yoga sessions and festival celebrations. The teachers are incredibly caring."
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pink-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                  RK
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Rajesh Kumar</h3>
                  <div className="text-yellow-500 text-sm">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Excellent facilities and safety measures. The parent app keeps us updated throughout
                the day. Our son has shown remarkable progress in both Hindi and English."
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  AM
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Anjali Mehta</h3>
                  <div className="text-yellow-500 text-sm">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The cultural celebrations and emphasis on values like respect and gratitude set
                Tiny Stars apart. The admission process was smooth and the staff is always helpful."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Visit Us Today!</h2>
          <p className="text-xl mb-8 opacity-90">
            Experience our warm, nurturing environment and see why families choose Tiny Stars
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-3 bg-white/20 px-6 py-3 rounded-full">
              <span className="text-2xl">📞</span>
              <span className="font-semibold">(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 bg-white/20 px-6 py-3 rounded-full">
              <span className="text-2xl">✉️</span>
              <span className="font-semibold">info@tinystars.com</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Tiny Stars Preschool</h3>
            <p className="text-gray-400 text-sm">
              Where traditional values meet modern education
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-white">Programs</Link></li>
              <li><Link href="/admissions" className="hover:text-white">Admissions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📞 (555) 123-4567</li>
              <li>✉️ info@tinystars.com</li>
              <li>📍 123 Education Lane</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <p className="text-sm text-gray-400">Monday - Friday</p>
            <p className="text-sm text-gray-400">7:00 AM - 6:00 PM</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; 2024 Tiny Stars Preschool. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
