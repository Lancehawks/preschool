import Link from "next/link";

export default function Programs() {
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
              <Link href="/programs" className="text-purple-600 font-semibold">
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
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4">
            <span className="text-6xl">📚</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Our Programs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Age-appropriate programs blending Indian values with modern pedagogy for holistic child development
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Unique Approach</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-3">🧘</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Daily Yoga & Meditation</h3>
                <p className="text-gray-600">
                  Every day begins with age-appropriate yoga and breathing exercises to enhance focus and emotional balance
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🗣️</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Bilingual Learning</h3>
                <p className="text-gray-600">
                  English and Hindi language development through stories, songs, and conversations
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🎭</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Cultural Arts</h3>
                <p className="text-gray-600">
                  Indian classical music, folk dances, and traditional arts integrated into weekly curriculum
                </p>
              </div>
            </div>
          </div>

          {/* Playgroup Program */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-purple-100">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-80 md:h-auto">
                  <img
                    src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=500&fit=crop"
                    alt="Playgroup children"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 right-6 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
                    Ages 1.5-2.5
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Playgroup Program</h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    A gentle introduction to school life focusing on social interaction, sensory exploration, and basic motor skills development in a nurturing environment.
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Focus Areas:</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Sensory Play:</span>
                        <span className="text-gray-600"> Sand, water, clay exploration for cognitive development</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Music & Movement:</span>
                        <span className="text-gray-600"> Simple nursery rhymes, lullabies, and Indian folk songs</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Basic Motor Skills:</span>
                        <span className="text-gray-600"> Crawling, walking, climbing activities</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Social Bonding:</span>
                        <span className="text-gray-600"> Circle time, group play, learning to share</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Indian Touch:</span> Introduction to "Namaste" greeting, simple Sanskrit shlokas, and traditional Indian toys like wooden blocks and puppets
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Nursery Program */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-purple-100">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="order-2 md:order-1 p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Nursery Program</h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    Building on foundational skills with focus on language development, basic numeracy, and fostering independence through structured activities and play.
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Focus Areas:</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Language Development:</span>
                        <span className="text-gray-600"> Vocabulary building through storytelling from Panchatantra</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Pre-Numeracy:</span>
                        <span className="text-gray-600"> Numbers 1-20, counting games, shapes and colors</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Fine Motor Skills:</span>
                        <span className="text-gray-600"> Crayoning, pasting, simple rangoli patterns</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Value Education:</span>
                        <span className="text-gray-600"> Learning respect, sharing, and gratitude through stories</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Indian Touch:</span> Introduction to Hindi alphabets, celebration of festivals like Diwali and Holi, traditional Indian games like "Antakshari"
                    </p>
                  </div>
                </div>
                <div className="order-1 md:order-2 relative h-80 md:h-auto">
                  <img
                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=500&fit=crop"
                    alt="Nursery children"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
                    Ages 2.5-3.5
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Junior KG Program */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-purple-100">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-80 md:h-auto">
                  <img
                    src="https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&h=500&fit=crop"
                    alt="Junior KG children"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 right-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
                    Ages 3.5-4.5
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Junior KG Program</h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    Structured learning environment introducing reading readiness, mathematical concepts, and creative expression while nurturing curiosity and critical thinking.
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Focus Areas:</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Reading Readiness:</span>
                        <span className="text-gray-600"> Phonics, letter recognition, simple word formation</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Math Concepts:</span>
                        <span className="text-gray-600"> Numbers 1-50, basic addition, patterns, measurement</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Creative Arts:</span>
                        <span className="text-gray-600"> Drawing, painting, clay modeling, Indian folk art</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Environmental Awareness:</span>
                        <span className="text-gray-600"> Nature walks, gardening, understanding seasons</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Indian Touch:</span> Basic Hindi reading and writing, Indian classical dance introduction, stories from Mahabharata and Ramayana
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Senior KG Program */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-purple-100">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="order-2 md:order-1 p-8 lg:p-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Senior KG Program</h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    Comprehensive school readiness program preparing children for formal education with strong academic foundation, social skills, and emotional intelligence.
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Focus Areas:</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Reading & Writing:</span>
                        <span className="text-gray-600"> Fluent reading, sentence formation, creative writing</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Advanced Math:</span>
                        <span className="text-gray-600"> Numbers 1-100, addition/subtraction, time, money concepts</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">General Knowledge:</span>
                        <span className="text-gray-600"> Indian states, capitals, famous personalities, current affairs</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                      <div>
                        <span className="font-semibold text-gray-900">Life Skills:</span>
                        <span className="text-gray-600"> Problem-solving, decision-making, self-care routines</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-pink-50 border-l-4 border-pink-500 p-4 rounded">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Indian Touch:</span> Bilingual proficiency in Hindi and English, understanding Indian geography and culture, participation in cultural programs
                    </p>
                  </div>
                </div>
                <div className="order-1 md:order-2 relative h-80 md:h-auto">
                  <img
                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=500&fit=crop"
                    alt="Senior KG children"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
                    Ages 4.5-6
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">A Day at Tiny Stars</h2>
            <p className="text-xl text-gray-600">Structured yet flexible schedule balancing learning and play</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-orange-400 to-pink-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  7:00
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Morning Arrival & Free Play</h3>
                  <p className="text-gray-600">Warm welcome, health check, free exploration time</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-purple-400 to-pink-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  8:00
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Morning Circle & Yoga</h3>
                  <p className="text-gray-600">Group greetings, Surya Namaskar, breathing exercises</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-green-400 to-teal-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  8:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Healthy Breakfast</h3>
                  <p className="text-gray-600">Nutritious Indian and continental options, table manners</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-blue-400 to-indigo-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  9:00
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Academic Learning Time</h3>
                  <p className="text-gray-600">Language, math, science activities with hands-on learning</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-pink-400 to-purple-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  10:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Outdoor Play & Sports</h3>
                  <p className="text-gray-600">Physical activities, traditional games like kho-kho</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  11:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Creative Arts & Crafts</h3>
                  <p className="text-gray-600">Drawing, painting, rangoli making, clay modeling</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-red-400 to-pink-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  12:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Lunch Time</h3>
                  <p className="text-gray-600">Freshly prepared meals, learning sharing and gratitude</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-indigo-400 to-purple-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  1:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Rest Time / Story Time</h3>
                  <p className="text-gray-600">Quiet time, stories from Indian epics and world literature</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-teal-400 to-green-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  2:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Music & Dance</h3>
                  <p className="text-gray-600">Classical music, folk dances, rhythm instruments</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-purple-400 to-pink-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  3:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Evening Snack</h3>
                  <p className="text-gray-600">Healthy Indian snacks, juice, and fruits</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-orange-400 to-red-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  4:00
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Free Play & Activities</h3>
                  <p className="text-gray-600">Indoor games, puzzles, books, imaginative play</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-pink-400 to-purple-400 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold flex-shrink-0">
                  5:30
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Departure</h3>
                  <p className="text-gray-600">Recap of the day, goodbye rituals, parent communication</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Activities */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Special Weekly Activities</h2>
            <p className="text-xl text-gray-600">Enrichment programs included in all our curricula</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-orange-100 to-pink-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">🎵</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Music Day</h3>
              <p className="text-gray-600 text-sm">
                Classical instruments, singing, rhythm exercises
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">💃</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dance Day</h3>
              <p className="text-gray-600 text-sm">
                Classical and folk dances from different states
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-teal-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nature Day</h3>
              <p className="text-gray-600 text-sm">
                Gardening, nature walks, environmental awareness
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">🍳</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cooking Day</h3>
              <p className="text-gray-600 text-sm">
                Simple recipes, healthy food habits, kitchen science
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Find the Perfect Program for Your Child</h2>
          <p className="text-xl mb-8 opacity-90">
            Schedule a visit to see our programs in action and meet our teachers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all">
                Enroll Now
              </button>
            </Link>
            <Link href="/contact">
              <button className="bg-purple-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-900 transition-all">
                Book a Tour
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
