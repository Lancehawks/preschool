import Link from "next/link";

export default function About() {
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
              <Link href="/about" className="text-purple-600 font-semibold">
                About Us
              </Link>
              <Link href="/programs" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Programs
              </Link>
              <Link href="/admissions" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Admissions
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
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
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="text-6xl">🪔</span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              About Tiny Stars Preschool
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Where traditional Indian values meet modern early childhood education
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2009, Tiny Stars Preschool was born from a vision to create a nurturing
                environment that blends the rich traditions of Indian culture with contemporary
                educational practices. We believe in holistic development - nurturing not just the
                mind, but also the heart and spirit of every child.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our approach is rooted in the ancient Indian concept of <span className="font-semibold text-purple-700">"Sanskar"</span>
                - imparting good values and culture. We integrate traditional Indian values like
                respect for elders, compassion for all living beings, and the importance of family,
                while ensuring children are prepared for a global future.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Over the past 15 years, we have nurtured over 2,000 children, watching them grow
                into confident, kind, and curious individuals ready to make their mark on the world.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop"
                alt="Children learning together"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-orange-500 to-pink-500 text-white p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values - Indian Cultural Touch */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">Rooted in Indian Traditions, Growing Global Citizens</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-orange-500">
              <div className="text-5xl mb-4">🙏</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Sanskar (Values)</h3>
              <p className="text-gray-600">
                We instill timeless Indian values - respect for elders, gratitude, humility, and
                compassion. Children learn "Namaste" as more than a greeting; it's a gesture of
                respect and recognizing the divine in everyone.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-green-500">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Holistic Growth</h3>
              <p className="text-gray-600">
                Drawing from the ancient gurukul system, we focus on the complete development of
                the child - mental, physical, emotional, and spiritual. Our curriculum includes
                yoga, meditation, and mindfulness practices.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-purple-500">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Unity in Diversity</h3>
              <p className="text-gray-600">
                Celebrating India's beautiful diversity, we teach children about different festivals,
                languages, and traditions. From Diwali to Eid, Holi to Christmas - children learn
                to appreciate and celebrate all cultures.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-pink-500">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Love for Learning</h3>
              <p className="text-gray-600">
                Inspired by the Indian reverence for knowledge (Vidya), we cultivate curiosity and
                a lifelong love for learning. We celebrate Saraswati Puja, honoring the goddess
                of knowledge and wisdom.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500">
              <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Family Partnership</h3>
              <p className="text-gray-600">
                Embracing the Indian joint family spirit, we believe in strong parent-teacher
                partnerships. Regular family engagement activities and cultural celebrations
                strengthen our community bonds.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-yellow-500">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Creative Expression</h3>
              <p className="text-gray-600">
                Through Indian classical arts, folk dances, storytelling from Panchatantra and
                Jataka tales, children explore their creativity while connecting with their
                cultural heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Facilities */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">World-Class Facilities</h2>
            <p className="text-xl text-gray-600">Creating the Perfect Environment for Learning</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=250&fit=crop"
                alt="Bright classrooms"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Bright Classrooms</h3>
                <p className="text-gray-600">
                  Spacious, well-lit rooms decorated with educational materials and vibrant
                  Indian art, creating an engaging learning atmosphere.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=400&h=250&fit=crop"
                alt="Outdoor play area"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Safe Play Areas</h3>
                <p className="text-gray-600">
                  Secured outdoor spaces with age-appropriate equipment, sandpits, and shaded
                  areas for physical development and outdoor learning.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=400&h=250&fit=crop"
                alt="Activity room"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Activity Rooms</h3>
                <p className="text-gray-600">
                  Dedicated spaces for arts & crafts, music, dance, and yoga where children
                  explore their creativity and cultural expression.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop"
                alt="Library corner"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Library Corner</h3>
                <p className="text-gray-600">
                  Cozy reading nooks with diverse books including Indian folktales, moral
                  stories, and contemporary literature in multiple languages.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400&h=250&fit=crop"
                alt="Healthy meals"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Nutrition Center</h3>
                <p className="text-gray-600">
                  Clean kitchen facilities providing fresh, healthy meals with Indian and
                  continental options, accommodating all dietary preferences.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop"
                alt="Security systems"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Safety & Security</h3>
                <p className="text-gray-600">
                  24/7 CCTV monitoring, secure entry systems, trained security personnel,
                  and comprehensive safety protocols for complete peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Dedicated Team</h2>
            <p className="text-xl text-gray-600">Experienced Educators Committed to Your Child's Success</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden text-center">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop"
                alt="Director"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Dr. Priya Sharma</h3>
                <p className="text-purple-600 font-semibold mb-2">Director & Founder</p>
                <p className="text-sm text-gray-600">
                  Ph.D. in Early Childhood Education, 20+ years experience
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden text-center">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop"
                alt="Principal"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Anita Desai</h3>
                <p className="text-purple-600 font-semibold mb-2">Principal</p>
                <p className="text-sm text-gray-600">
                  M.Ed., Montessori Certified, 15 years in preschool education
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden text-center">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&h=300&fit=crop"
                alt="Teacher"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Kavita Patel</h3>
                <p className="text-purple-600 font-semibold mb-2">Lead Teacher</p>
                <p className="text-sm text-gray-600">
                  B.Ed., Specialization in Playway Methods, 10 years experience
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden text-center">
              <img
                src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&h=300&fit=crop"
                alt="Music Teacher"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Ravi Kumar</h3>
                <p className="text-purple-600 font-semibold mb-2">Music & Arts Teacher</p>
                <p className="text-sm text-gray-600">
                  Classical Music Graduate, Specialization in Child Arts Education
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Celebrations */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Celebrating Our Culture</h2>
            <p className="text-xl text-gray-600">Special Events & Festivals Throughout the Year</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-3">🪔</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Diwali Celebration</h3>
              <p className="text-sm text-gray-600">Festival of lights, rangoli making, and traditional sweets</p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-3">🎨</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Holi Fun Day</h3>
              <p className="text-sm text-gray-600">Safe color play, music, dance, and festive treats</p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-teal-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-3">🌾</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Harvest Festivals</h3>
              <p className="text-sm text-gray-600">Pongal, Baisakhi, Onam - celebrating diversity</p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-3">📖</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Saraswati Puja</h3>
              <p className="text-sm text-gray-600">Honoring knowledge, books, and learning</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Join Our Family?</h2>
          <p className="text-xl mb-8 opacity-90">
            Schedule a tour to experience our unique blend of Indian values and modern education
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all">
                Start Enrollment
              </button>
            </Link>
            <Link href="/contact">
              <button className="bg-purple-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-900 transition-all">
                Schedule a Visit
              </button>
            </Link>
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
