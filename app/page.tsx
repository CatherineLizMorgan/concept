import Link from 'next/link'
import { CheckCircle, GraduationCap, Clock, Users, Shield } from 'lucide-react'

export default function Home() {
  const packages = [
    {
      name: 'Basic Package',
      price: '$150-200',
      universities: 3,
      features: [
        'Apply to 3 universities',
        'Basic document translation',
        'Application tracking dashboard',
        'Email support',
      ],
      tier: 'BASIC',
    },
    {
      name: 'Standard Package',
      price: '$300-400',
      universities: 5,
      features: [
        'Apply to 5 universities',
        'English test requirement filter',
        'Priority document processing',
        'WhatsApp/WeChat support',
        '1 university interview prep session',
      ],
      tier: 'STANDARD',
      popular: true,
    },
    {
      name: 'Premium Package',
      price: '$500-700',
      universities: 8,
      features: [
        'Apply to 8 universities',
        'Full school matching based on profile',
        'Visa document preparation included',
        'Dedicated counselor',
        '3 interview prep sessions',
      ],
      tier: 'PREMIUM',
    },
    {
      name: 'VIP Guarantee Package',
      price: '$1,000-1,500',
      universities: 'Unlimited',
      features: [
        'Unlimited applications until accepted',
        'Guaranteed acceptance to at least 1 school',
        'Full refund if no acceptances',
        'Premium visa processing',
        'Personal counselor on-call',
        'Pre-arrival concierge services',
      ],
      tier: 'VIP_GUARANTEE',
      vip: true,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold">StudyPH</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link href="#packages" className="text-gray-600 hover:text-primary-600">
              Packages
            </Link>
            <Link href="#universities" className="text-gray-600 hover:text-primary-600">
              Universities
            </Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-primary-600">
              How It Works
            </Link>
          </nav>
          <div className="flex space-x-4">
            <Link
              href="/login"
              className="text-gray-600 hover:text-primary-600 px-4 py-2"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-50 to-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Your Gateway to Studying in the Philippines
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Apply to multiple universities with one simple application.
            We help Chinese students find and secure their ideal Masters program in the Philippines.
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <Link
              href="/register"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700"
            >
              Start Your Application
            </Link>
            <Link
              href="#how-it-works"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-primary-600 hover:bg-primary-50"
            >
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-600 mb-2">96%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-600 mb-2">1</div>
              <div className="text-gray-600">Application for Multiple Schools</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-600 mb-2">Fast</div>
              <div className="text-gray-600">No Multiple Agency Fees</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">Create Profile</h3>
              <p className="text-gray-600 text-sm">
                Upload your CV and transcripts or fill in your details manually
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">Choose Package</h3>
              <p className="text-gray-600 text-sm">
                Select the package that fits your needs and budget
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">We Apply for You</h3>
              <p className="text-gray-600 text-sm">
                We send your application to multiple universities simultaneously
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">4</span>
              </div>
              <h3 className="font-semibold mb-2">Get Accepted</h3>
              <p className="text-gray-600 text-sm">
                Receive acceptances and choose your preferred university
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Choose Your Package</h2>
          <p className="text-center text-gray-600 mb-12">
            Select the package that best fits your needs
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {packages.map((pkg) => (
              <div
                key={pkg.tier}
                className={`bg-white rounded-lg shadow-lg p-6 ${
                  pkg.popular ? 'ring-2 ring-primary-600 relative' : ''
                } ${pkg.vip ? 'ring-2 ring-yellow-500 relative' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                {pkg.vip && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-yellow-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Guaranteed Acceptance
                    </span>
                  </div>
                )}
                <div className="text-center mb-6 mt-4">
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {pkg.price}
                  </div>
                  <div className="text-gray-600 text-sm">
                    Apply to {pkg.universities} {typeof pkg.universities === 'number' ? 'universities' : ''}
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/register?package=${pkg.tier}`}
                  className={`block w-full text-center py-3 rounded-lg font-semibold ${
                    pkg.vip
                      ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                      : pkg.popular
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
          {/* VIP Guarantee Terms */}
          <div className="mt-8 max-w-3xl mx-auto bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h4 className="font-semibold mb-2 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-yellow-600" />
              VIP Guarantee Terms
            </h4>
            <p className="text-sm text-gray-700">
              Our VIP Guarantee ensures acceptance to at least one accredited university in the Philippines.
              If you receive zero acceptances after 60 days, you will receive a full refund minus a $200 administrative fee.
              Student must apply to all recommended schools and provide all requested documents within the specified timeline.
              Acceptance to foundation or preparatory programs fulfills the guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Save Time & Money</h3>
              <p className="text-gray-600 text-sm">
                Submit one application to multiple universities without paying multiple agency fees
              </p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Expert Guidance</h3>
              <p className="text-gray-600 text-sm">
                Our team has deep knowledge of Philippine universities and their requirements
              </p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">96% Success Rate</h3>
              <p className="text-gray-600 text-sm">
                Most of our applicants get accepted to at least one university
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-8 w-8" />
                <span className="text-xl font-bold">StudyPH</span>
              </div>
              <p className="text-gray-400 text-sm">
                Helping Chinese students achieve their dreams of studying in the Philippines.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#packages">Packages</Link></li>
                <li><Link href="#universities">Universities</Link></li>
                <li><Link href="#how-it-works">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: support@studyph.com</li>
                <li>WeChat: studyph_official</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Student Application Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
