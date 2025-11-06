import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">📞 (555) 123-4567</span>
            <span className="flex items-center gap-2">
              ✉️ info@tinystars.com
            </span>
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
                <span className="text-white text-2xl font-bold">LPS</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Lancehawks Preschool
                </h1>
                <p className="text-xs text-gray-500">
                  Nurturing Young Minds Since 2009
                </p>
              </div>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-purple-600 font-semibold">
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/programs"
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                Programs
              </Link>
              <Link
                href="/admissions"
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                Admissions
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                Contact
              </Link>
            </div>
            <Link href="/contact">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                Schedule Tour
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-purple-800">
                  Now Enrolling for Fall 2026
                </span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Where Every Child
                <span className="block text-purple-600">Thrives & Grows</span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed">
                A nurturing, play-based learning environment where children ages
                2-5 develop essential skills for lifelong success. Licensed,
                accredited, and trusted by families for over 15 years.
              </p>

              {/* Key Benefits */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">
                    State Licensed & Nationally Accredited
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">
                    Experienced, Certified Teachers (5:1 Ratio)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">
                    Research-Based Curriculum & Safe Facilities
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Schedule a Tour
                </button>
                <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg transition-all duration-300 border-2 border-purple-600">
                  View Programs
                </button>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&h=600&fit=crop"
                  alt="Happy children learning in a bright classroom"
                  className="w-full h-[500px] object-cover"
                />
                {/* Overlay Stats */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="text-center">
                      <div className="text-3xl font-bold">500+</div>
                      <div className="text-sm">Happy Families</div>
                    </div>
                    <div className="text-center border-l border-r border-white/30">
                      <div className="text-3xl font-bold">15+</div>
                      <div className="text-sm">Years Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">5:1</div>
                      <div className="text-sm">Student Ratio</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Trust Badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-xl border-4 border-purple-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    ★★★★★
                  </div>
                  <div className="text-xs text-gray-600 font-semibold">
                    5-Star Rated
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-purple-900 mb-4">
              Why Choose Tiny Stars? ✨
            </h2>
            <p className="text-xl text-purple-600 max-w-2xl mx-auto">
              We provide a nurturing environment where every child can shine
              bright!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature Card 1 */}
            <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-3xl p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-5xl mx-auto mb-4 animate-bounce-slow">
                🎭
              </div>
              <h3 className="text-2xl font-bold text-purple-800 mb-2">
                Creative Play
              </h3>
              <p className="text-purple-600">
                Arts, crafts, music, and drama to spark imagination
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-5xl mx-auto mb-4 animate-float">
                🧮
              </div>
              <h3 className="text-2xl font-bold text-purple-800 mb-2">
                Early Learning
              </h3>
              <p className="text-purple-600">
                Math, literacy, and science through fun activities
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-5xl mx-auto mb-4 animate-wiggle">
                🤝
              </div>
              <h3 className="text-2xl font-bold text-purple-800 mb-2">
                Social Skills
              </h3>
              <p className="text-purple-600">
                Building friendships and developing emotional intelligence
              </p>
            </div>

            {/* Feature Card 4 */}
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-5xl mx-auto mb-4 animate-bounce-slow">
                🌳
              </div>
              <h3 className="text-2xl font-bold text-purple-800 mb-2">
                Outdoor Fun
              </h3>
              <p className="text-purple-600">
                Safe outdoor spaces for physical development and exploration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Certifications Section */}
      <section className="py-12 px-4 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                NAEYC
              </div>
              <div className="text-sm text-gray-600">Accredited</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                Licensed
              </div>
              <div className="text-sm text-gray-600">State Certified</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">CPR</div>
              <div className="text-sm text-gray-600">All Staff Trained</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">A+</div>
              <div className="text-sm text-gray-600">Safety Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Age-Appropriate Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Developmentally appropriate curriculum designed to meet the unique
              needs of each age group
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Program 1 - Tiny Tots */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200">
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop"
                  alt="Toddlers learning through play"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                  Ages 2-3
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Toddler Program
                </h3>
                <p className="text-gray-600 mb-4">
                  Gentle introduction to structured learning through sensory
                  exploration, social interaction, and play-based activities.
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Potty training support</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Language development</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Motor skill building</span>
                  </li>
                </ul>
                <button className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all">
                  Learn More
                </button>
              </div>
            </div>

            {/* Program 2 - Preschool */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200">
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&h=300&fit=crop"
                  alt="Preschoolers engaged in learning"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                  Ages 3-4
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Preschool Program
                </h3>
                <p className="text-gray-600 mb-4">
                  Building foundational academic and social skills through
                  hands-on learning, creative expression, and group activities.
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Early literacy & math</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Creative arts & music</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Social-emotional learning</span>
                  </li>
                </ul>
                <button className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all">
                  Learn More
                </button>
              </div>
            </div>

            {/* Program 3 - Pre-K */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200">
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop"
                  alt="Pre-K children preparing for kindergarten"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                  Ages 4-5
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Pre-Kindergarten
                </h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive kindergarten readiness program focusing on
                  academic skills, independence, and confidence building.
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Reading & writing prep</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>STEM activities</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Kindergarten transition</span>
                  </li>
                </ul>
                <button className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Activities Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-200 rounded-full opacity-50 animate-float"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-200 rounded-full opacity-50 animate-bounce-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-yellow-200 rounded-full opacity-50 animate-wiggle"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full font-bold text-lg mb-4 animate-bounce-slow">
              🌈 A Day at Tiny Stars
            </span>
            <h2 className="text-5xl font-bold text-purple-900 mb-4">
              Fun-Filled Daily Activities 🎪
            </h2>
            <p className="text-xl text-purple-600 max-w-3xl mx-auto">
              Every day is an adventure with our carefully planned activities
              designed to spark curiosity and joy!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Morning Circle */}
            <div className="group">
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-8 shadow-xl transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-yellow-300">
                <div className="text-6xl mb-4 text-center group-hover:animate-bounce-slow">
                  🌅
                </div>
                <h3 className="text-2xl font-bold text-purple-800 mb-3 text-center">
                  Morning Circle
                </h3>
                <p className="text-purple-600 text-center mb-4">
                  Start the day with songs, stories, and sharing time to build
                  community and excitement for learning!
                </p>
                <div className="bg-white/80 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-purple-700">
                    8:00 AM - 8:30 AM
                  </p>
                </div>
              </div>
            </div>

            {/* Creative Arts */}
            <div className="group">
              <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl p-8 shadow-xl transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-pink-300">
                <div className="text-6xl mb-4 text-center group-hover:animate-wiggle">
                  🎨
                </div>
                <h3 className="text-2xl font-bold text-purple-800 mb-3 text-center">
                  Creative Arts
                </h3>
                <p className="text-purple-600 text-center mb-4">
                  Painting, drawing, crafts, and messy play to express
                  creativity and develop fine motor skills!
                </p>
                <div className="bg-white/80 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-purple-700">
                    9:00 AM - 10:00 AM
                  </p>
                </div>
              </div>
            </div>

            {/* Outdoor Play */}
            <div className="group">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 shadow-xl transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-green-300">
                <div className="text-6xl mb-4 text-center group-hover:animate-bounce-slow">
                  🏃
                </div>
                <h3 className="text-2xl font-bold text-purple-800 mb-3 text-center">
                  Outdoor Play
                </h3>
                <p className="text-purple-600 text-center mb-4">
                  Running, climbing, and exploring in our safe outdoor space to
                  build physical strength and coordination!
                </p>
                <div className="bg-white/80 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-purple-700">
                    10:30 AM - 11:30 AM
                  </p>
                </div>
              </div>
            </div>

            {/* Music & Movement */}
            <div className="group">
              <div className="bg-gradient-to-br from-purple-100 to-violet-100 rounded-3xl p-8 shadow-xl transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-purple-300">
                <div className="text-6xl mb-4 text-center group-hover:animate-wiggle">
                  🎵
                </div>
                <h3 className="text-2xl font-bold text-purple-800 mb-3 text-center">
                  Music & Movement
                </h3>
                <p className="text-purple-600 text-center mb-4">
                  Dancing, singing, and rhythm activities to develop
                  coordination and love for music!
                </p>
                <div className="bg-white/80 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-purple-700">
                    1:00 PM - 1:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Story Time */}
            <div className="group">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-8 shadow-xl transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-blue-300">
                <div className="text-6xl mb-4 text-center group-hover:animate-float">
                  📚
                </div>
                <h3 className="text-2xl font-bold text-purple-800 mb-3 text-center">
                  Story Time
                </h3>
                <p className="text-purple-600 text-center mb-4">
                  Magical stories and puppet shows that inspire imagination and
                  build early literacy skills!
                </p>
                <div className="bg-white/80 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-purple-700">
                    2:00 PM - 2:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Science & Discovery */}
            <div className="group">
              <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-3xl p-8 shadow-xl transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-orange-300">
                <div className="text-6xl mb-4 text-center group-hover:animate-bounce-slow">
                  🔬
                </div>
                <h3 className="text-2xl font-bold text-purple-800 mb-3 text-center">
                  Science & Discovery
                </h3>
                <p className="text-purple-600 text-center mb-4">
                  Hands-on experiments and exploration to spark curiosity about
                  the world around us!
                </p>
                <div className="bg-white/80 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-purple-700">
                    3:00 PM - 3:45 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-purple-900 mb-4">
              What Parents Say 💬
            </h2>
            <p className="text-xl text-purple-600 max-w-2xl mx-auto">
              Hear from our amazing Tiny Stars families!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-pink-200">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-3xl border-4 border-white shadow-lg">
                  👩
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-purple-800 text-lg">
                    Sarah Johnson
                  </h4>
                  <div className="flex text-yellow-400 text-xl">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-purple-600 italic leading-relaxed">
                "My daughter absolutely loves Tiny Stars! She comes home every
                day excited to tell me about what she learned. The teachers are
                amazing and truly care about each child's development."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-purple-200">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-3xl border-4 border-white shadow-lg">
                  👨
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-purple-800 text-lg">
                    Michael Chen
                  </h4>
                  <div className="flex text-yellow-400 text-xl">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-purple-600 italic leading-relaxed">
                "The best decision we made! Our son has grown so much socially
                and academically. The curriculum is perfect and the facilities
                are top-notch. Highly recommend!"
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-blue-200">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-3xl border-4 border-white shadow-lg">
                  👩
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-purple-800 text-lg">
                    Emily Rodriguez
                  </h4>
                  <div className="flex text-yellow-400 text-xl">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-purple-600 italic leading-relaxed">
                "Tiny Stars feels like a second home for our twins. They've made
                wonderful friends and the creative activities keep them engaged.
                We couldn't be happier!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-purple-900 mb-4">
              Peek into Our Classroom 📸
            </h2>
            <p className="text-xl text-purple-600 max-w-2xl mx-auto">
              See the magic happening every day at Tiny Stars!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Gallery 1 - Art Class */}
            <div className="relative group overflow-hidden rounded-3xl shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 border-4 border-pink-300">
              <div className="w-full h-64 bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 flex items-center justify-center relative">
                <div className="absolute top-4 left-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl animate-wiggle border-3 border-white">
                  🖌️
                </div>
                <div className="absolute bottom-4 right-4 w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center text-3xl animate-bounce-slow border-3 border-white">
                  🎨
                </div>
                <div className="text-8xl animate-float">🖍️</div>
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-bold p-4 text-lg">
                    Art Class Fun 🎨
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery 2 - Outdoor Adventures */}
            <div className="relative group overflow-hidden rounded-3xl shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 border-4 border-green-300">
              <div className="w-full h-64 bg-gradient-to-br from-green-200 via-emerald-200 to-teal-200 flex items-center justify-center relative">
                <div className="absolute top-4 right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl animate-bounce-slow border-3 border-white">
                  ☀️
                </div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center text-3xl animate-wiggle border-3 border-white">
                  ⚽
                </div>
                <div className="text-8xl animate-bounce-slow">🌳</div>
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-bold p-4 text-lg">
                    Outdoor Adventures 🌳
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery 3 - Story Time */}
            <div className="relative group overflow-hidden rounded-3xl shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 border-4 border-blue-300">
              <div className="w-full h-64 bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200 flex items-center justify-center relative">
                <div className="absolute top-4 left-4 w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center text-2xl animate-float border-3 border-white">
                  ✨
                </div>
                <div className="absolute bottom-4 right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-3xl animate-wiggle border-3 border-white">
                  📖
                </div>
                <div className="text-8xl animate-wiggle">📚</div>
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-bold p-4 text-lg">
                    Story Time Magic 📚
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery 4 - Discovery Time */}
            <div className="relative group overflow-hidden rounded-3xl shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 border-4 border-orange-300">
              <div className="w-full h-64 bg-gradient-to-br from-orange-200 via-amber-200 to-yellow-200 flex items-center justify-center relative">
                <div className="absolute top-4 right-4 w-12 h-12 bg-green-400 rounded-full flex items-center justify-center text-2xl animate-bounce-slow border-3 border-white">
                  💡
                </div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center text-3xl animate-float border-3 border-white">
                  🧪
                </div>
                <div className="text-8xl animate-float">🔬</div>
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-bold p-4 text-lg">
                    Discovery Time 🔬
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              View Full Gallery →
            </button>
          </div>
        </div>
      </section>

      {/* Fun Facts Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-purple-900 mb-4">
              Did You Know? 🤓
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-6 text-center shadow-xl transform hover:rotate-3 hover:scale-105 transition-all duration-300 border-4 border-yellow-400">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-3xl font-bold text-purple-800 mb-2">50+</h3>
              <p className="text-purple-600 font-semibold">
                Art Projects Per Year
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 text-center shadow-xl transform hover:rotate-3 hover:scale-105 transition-all duration-300 border-4 border-pink-400">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-3xl font-bold text-purple-800 mb-2">1000+</h3>
              <p className="text-purple-600 font-semibold">
                Books in Our Library
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 text-center shadow-xl transform hover:rotate-3 hover:scale-105 transition-all duration-300 border-4 border-purple-400">
              <div className="text-5xl mb-4">🌳</div>
              <h3 className="text-3xl font-bold text-purple-800 mb-2">5000</h3>
              <p className="text-purple-600 font-semibold">Sq Ft Play Area</p>
            </div>

            <div className="bg-white rounded-3xl p-6 text-center shadow-xl transform hover:rotate-3 hover:scale-105 transition-all duration-300 border-4 border-blue-400">
              <div className="text-5xl mb-4">👨‍🏫</div>
              <h3 className="text-3xl font-bold text-purple-800 mb-2">5:1</h3>
              <p className="text-purple-600 font-semibold">
                Student-Teacher Ratio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Ready to Start the Adventure? 🎈
          </h2>
          <p className="text-2xl text-white/90 mb-8">
            Schedule a tour and see why families love Tiny Stars Preschool!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              Schedule a Tour
            </button>
            <button className="bg-transparent border-4 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-700 transition-all duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-xl">
                  🎨
                </div>
                <span className="text-xl font-bold">Tiny Stars</span>
              </div>
              <p className="text-purple-200">
                Where traditional values meet modern education
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-purple-200">
                <li>
                  <Link
                    href="/"
                    className="hover:text-pink-300 transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-pink-300 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs"
                    className="hover:text-pink-300 transition-colors"
                  >
                    Programs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admissions"
                    className="hover:text-pink-300 transition-colors"
                  >
                    Admissions
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-purple-200">
                <li>📞 (555) 123-4567</li>
                <li>✉️ info@tinystars.com</li>
                <li>📍 123 Education Lane</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hours</h4>
              <ul className="space-y-2 text-purple-200">
                <li>Monday - Friday</li>
                <li>7:00 AM - 6:00 PM</li>
                <li className="pt-2">Saturday: Tours only</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-700 pt-8 text-center text-purple-200">
            <p>&copy; 2024 Tiny Stars Preschool. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
