import Link from "next/link";

export default function Admissions() {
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
              <Link href="/admissions" className="text-purple-600 font-semibold">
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
            <span className="text-6xl">✨</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Admissions Open for 2024-25
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Begin your child's journey of learning, growth, and discovery at Tiny Stars Preschool
          </p>
          <div className="inline-block bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg">
            Limited Seats Available - Enroll Now!
          </div>
        </div>
      </section>

      {/* Enrollment Process */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple Enrollment Process</h2>
            <p className="text-xl text-gray-600">Join the Tiny Stars family in just 5 easy steps</p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-300 to-pink-300"></div>

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="relative">
                <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  <div className="md:text-right mb-4 md:mb-0">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-200">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Step 1: Schedule a Visit</h3>
                      <p className="text-gray-600 mb-4">
                        Book a tour of our facilities to see our classrooms, meet our teachers, and
                        experience the Tiny Stars environment firsthand. Tours available Monday to Saturday.
                      </p>
                      <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
                        Book Your Tour
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-center md:justify-start">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl shadow-lg z-10">
                      1
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  <div className="flex justify-center md:justify-end order-1 md:order-1">
                    <div className="bg-gradient-to-br from-orange-500 to-pink-500 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl shadow-lg z-10">
                      2
                    </div>
                  </div>
                  <div className="order-2 md:order-2 mb-4 md:mb-0">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-200">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Step 2: Submit Application</h3>
                      <p className="text-gray-600 mb-4">
                        Fill out our comprehensive admission form online or in person. Required documents
                        include birth certificate, Aadhar card, vaccination records, and recent photographs.
                      </p>
                      <div className="text-sm text-gray-500">
                        <span className="font-semibold">Application Fee:</span> ₹500 (Non-refundable)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  <div className="md:text-right mb-4 md:mb-0">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Step 3: Parent-Teacher Meeting</h3>
                      <p className="text-gray-600 mb-4">
                        Meet with our academic team to discuss your child's needs, any special requirements,
                        dietary preferences, and address all your questions. This is also an opportunity to
                        understand our Indian values-based curriculum.
                      </p>
                      <div className="text-sm text-gray-500">
                        <span className="font-semibold">Duration:</span> 30-45 minutes
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center md:justify-start">
                    <div className="bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl shadow-lg z-10">
                      3
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative">
                <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  <div className="flex justify-center md:justify-end order-1 md:order-1">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl shadow-lg z-10">
                      4
                    </div>
                  </div>
                  <div className="order-2 md:order-2 mb-4 md:mb-0">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Step 4: Enrollment Confirmation</h3>
                      <p className="text-gray-600 mb-4">
                        Upon acceptance, secure your child's spot by paying the admission fee and first
                        term fees. Receive your welcome kit including school uniform details, supply list,
                        and parent handbook.
                      </p>
                      <div className="text-sm text-gray-500">
                        <span className="font-semibold">Seat confirmation within:</span> 48 hours
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 5 */}
              <div className="relative">
                <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  <div className="md:text-right mb-4 md:mb-0">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-pink-200">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Step 5: Welcome & Orientation</h3>
                      <p className="text-gray-600 mb-4">
                        Attend our comprehensive orientation program where we introduce school policies,
                        daily routines, parent communication systems, and conduct a "Shubh Aarambh" (auspicious
                        beginning) ceremony to officially welcome your child to Tiny Stars.
                      </p>
                      <div className="text-sm text-gray-500">
                        <span className="font-semibold">Includes:</span> Welcome ceremony with traditional rituals
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center md:justify-start">
                    <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl shadow-lg z-10">
                      5
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Transparent Fee Structure</h2>
            <p className="text-xl text-gray-600">Affordable, all-inclusive pricing with no hidden costs</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-4 text-center">
                <h3 className="text-2xl font-bold">Playgroup</h3>
                <p className="text-sm opacity-90">Ages 1.5-2.5</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">₹25,000</div>
                  <div className="text-gray-600">per term</div>
                </div>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Half-day program (4 hours)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Meals & snacks included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Learning materials</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Uniform (2 sets)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-4 text-center">
                <h3 className="text-2xl font-bold">Nursery</h3>
                <p className="text-sm opacity-90">Ages 2.5-3.5</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">₹30,000</div>
                  <div className="text-gray-600">per term</div>
                </div>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Full-day program (6 hours)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>All meals included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Learning materials & books</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Uniform (3 sets)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-4 border-purple-400">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 text-center relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-purple-900 px-3 py-1 rounded-full text-xs font-bold">
                  POPULAR
                </div>
                <h3 className="text-2xl font-bold">Junior KG</h3>
                <p className="text-sm opacity-90">Ages 3.5-4.5</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">₹35,000</div>
                  <div className="text-gray-600">per term</div>
                </div>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Full-day program (7 hours)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>All meals included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Complete book set</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Uniform (3 sets) + bag</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 text-center">
                <h3 className="text-2xl font-bold">Senior KG</h3>
                <p className="text-sm opacity-90">Ages 4.5-6</p>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">₹40,000</div>
                  <div className="text-gray-600">per term</div>
                </div>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Full-day program (7 hours)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>All meals included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Complete book set & stationery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Uniform (3 sets) + bag</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">What's Included</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl mb-2">🍱</div>
                <h4 className="font-semibold text-gray-900 mb-1">Nutritious Meals</h4>
                <p className="text-sm text-gray-600">Breakfast, lunch, and evening snacks</p>
              </div>
              <div>
                <div className="text-3xl mb-2">📚</div>
                <h4 className="font-semibold text-gray-900 mb-1">Learning Materials</h4>
                <p className="text-sm text-gray-600">Books, workbooks, and art supplies</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🎭</div>
                <h4 className="font-semibold text-gray-900 mb-1">Special Activities</h4>
                <p className="text-sm text-gray-600">Music, dance, yoga, and field trips</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-gray-600">
            <p className="mb-2"><span className="font-semibold">Payment Options:</span> Quarterly, Half-yearly, or Annual payments accepted</p>
            <p><span className="font-semibold">Sibling Discount:</span> 10% off on second child's fees</p>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Required Documents</h2>
            <p className="text-xl text-gray-600">Please have these documents ready for admission</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <div className="text-3xl mb-3">📄</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Birth Certificate</h3>
              <p className="text-gray-600 text-sm">
                Original birth certificate or municipality-issued certificate as proof of age
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pink-500">
              <div className="text-3xl mb-3">🆔</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aadhar Card</h3>
              <p className="text-gray-600 text-sm">
                Aadhar card copies of both child and parents for identification
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <div className="text-3xl mb-3">💉</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Vaccination Records</h3>
              <p className="text-gray-600 text-sm">
                Complete immunization record up to date as per child's age
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
              <div className="text-3xl mb-3">📸</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Photographs</h3>
              <p className="text-gray-600 text-sm">
                4 passport-size recent photographs of the child
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <div className="text-3xl mb-3">🏠</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Address Proof</h3>
              <p className="text-gray-600 text-sm">
                Utility bill, rent agreement, or any government-issued address proof
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-indigo-500">
              <div className="text-3xl mb-3">🩺</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Medical Certificate</h3>
              <p className="text-gray-600 text-sm">
                Health certificate from registered medical practitioner
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Policies */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Admission Policies</h2>
            <p className="text-xl text-gray-600">Important information for prospective parents</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="text-3xl">📅</span>
                Age Criteria
              </h3>
              <div className="space-y-3 text-gray-600">
                <p>
                  <span className="font-semibold">Playgroup:</span> Child should be 1.5 years old as on June 1st
                </p>
                <p>
                  <span className="font-semibold">Nursery:</span> Child should be 2.5 years old as on June 1st
                </p>
                <p>
                  <span className="font-semibold">Junior KG:</span> Child should be 3.5 years old as on June 1st
                </p>
                <p>
                  <span className="font-semibold">Senior KG:</span> Child should be 4.5 years old as on June 1st
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="text-3xl">🔄</span>
                Refund Policy
              </h3>
              <div className="space-y-3 text-gray-600">
                <p>
                  <span className="font-semibold">Application Fee:</span> Non-refundable in all cases
                </p>
                <p>
                  <span className="font-semibold">Admission Fee:</span> 50% refundable if withdrawn before term starts
                </p>
                <p>
                  <span className="font-semibold">Term Fees:</span> Refundable on pro-rata basis within first month
                </p>
                <p>
                  <span className="font-semibold">After First Month:</span> No refund for withdrawal
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="text-3xl">🎒</span>
                What to Bring
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Spare set of clothes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Water bottle (labeled)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Diaper bag (for toddlers)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Any prescribed medicines with doctor's note</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Comfort item (blanket/toy) for settling in</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="text-3xl">❤️</span>
                Parent Involvement
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Monthly parent-teacher meetings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Participation in cultural events</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Volunteering opportunities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Access to daily activity reports via app</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Parenting workshops and seminars</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Get answers to common admission queries</p>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Q: When do admissions open?
              </h3>
              <p className="text-gray-600">
                Admissions for the new academic year (starting in June) open in January. However, we
                accept mid-year admissions based on seat availability.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pink-500">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Q: Is transportation provided?
              </h3>
              <p className="text-gray-600">
                Yes, we provide safe transportation with GPS-enabled buses covering major areas. Transport
                fees are separate and depend on distance. Female attendants accompany all buses.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Q: What is the student-teacher ratio?
              </h3>
              <p className="text-gray-600">
                We maintain a ratio of 1:10 for Playgroup and Nursery, and 1:15 for Junior and Senior KG,
                ensuring personalized attention for every child.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Q: Can I customize meal preferences?
              </h3>
              <p className="text-gray-600">
                Absolutely! We accommodate all dietary preferences including Jain, vegetarian, vegan, and
                specific allergies. Our menu features a healthy mix of Indian and continental dishes.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Q: How do you incorporate Indian culture?
              </h3>
              <p className="text-gray-600">
                Daily yoga and meditation, celebration of all major Indian festivals, bilingual learning
                (Hindi-English), Indian classical arts, stories from Indian epics, and value-based education
                rooted in Indian philosophy.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-indigo-500">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Q: What safety measures are in place?
              </h3>
              <p className="text-gray-600">
                24/7 CCTV monitoring (parents can access via app), biometric entry, trained security guards,
                fire safety equipment, first-aid trained staff, regular safety drills, and secure pickup protocol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Enroll Your Child?</h2>
          <p className="text-xl mb-8 opacity-90">
            Limited seats available! Book your visit today and secure your child's future
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all">
              Apply Now
            </button>
            <Link href="/contact">
              <button className="bg-purple-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-900 transition-all">
                Schedule a Tour
              </button>
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📞</span>
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✉️</span>
              <span>info@tinystars.com</span>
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
