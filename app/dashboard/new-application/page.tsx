'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  GraduationCap,
  ArrowLeft,
  CheckCircle,
  Upload,
  DollarSign,
  FileText,
  Globe,
} from 'lucide-react'
import { getPackageDetails } from '@/lib/utils'

export default function NewApplicationPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [student, setStudent] = useState<any>(null)

  const [formData, setFormData] = useState({
    // Package
    packageTier: 'STANDARD',

    // Education
    currentEmployment: '',
    yearsOfExperience: 0,
    fieldOfInterest: '',
    highestDegree: '',
    university: '',
    major: '',
    gpa: '',
    graduationYear: new Date().getFullYear(),

    // English Proficiency
    hasEnglishTest: false,
    englishTestType: '',
    englishTestScore: '',
    planningToTakeTest: false,
    testPlannedDate: '',
    preferNoTestSchools: false,
    studiedInEnglish: false,
    workedInEnglish: false,

    // Preferences
    budgetMin: 30000,
    budgetMax: 100000,
    locationPreference: [] as string[],
    preferredStartDate: '',
    preferredPrograms: [] as string[],

    // Documents
    cvFile: null as File | null,
    transcriptFile: null as File | null,
    englishProofFile: null as File | null,
  })

  useEffect(() => {
    fetchStudent()
  }, [])

  const fetchStudent = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/login')
        return
      }

      const res = await fetch('/api/students/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) {
        throw new Error('Failed to fetch student data')
      }

      const data = await res.json()
      setStudent(data)

      // Pre-fill form with existing student data
      if (data) {
        setFormData((prev) => ({
          ...prev,
          currentEmployment: data.currentEmployment || '',
          yearsOfExperience: data.yearsOfExperience || 0,
          fieldOfInterest: data.fieldOfInterest || '',
          highestDegree: data.highestDegree || '',
          university: data.university || '',
          major: data.major || '',
          gpa: data.gpa || '',
          graduationYear: data.graduationYear || new Date().getFullYear(),
          hasEnglishTest: data.hasEnglishTest || false,
          englishTestType: data.englishTestType || '',
          englishTestScore: data.englishTestScore || '',
          planningToTakeTest: data.planningToTakeTest || false,
          preferNoTestSchools: data.preferNoTestSchools || false,
          studiedInEnglish: data.studiedInEnglish || false,
          workedInEnglish: data.workedInEnglish || false,
          budgetMin: data.budgetMin || 30000,
          budgetMax: data.budgetMax || 100000,
          locationPreference: data.locationPreference || [],
        }))
      }
    } catch (error) {
      console.error('Error fetching student:', error)
      router.push('/login')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData({ ...formData, [name]: checked })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0] || null
    setFormData({ ...formData, [field]: file })
  }

  const handleLocationToggle = (location: string) => {
    setFormData((prev) => ({
      ...prev,
      locationPreference: prev.locationPreference.includes(location)
        ? prev.locationPreference.filter((l) => l !== location)
        : [...prev.locationPreference, location],
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/login')
        return
      }

      // First, update student profile
      const updateData = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            updateData.append(key, JSON.stringify(value))
          } else if (value instanceof File) {
            updateData.append(key, value)
          } else {
            updateData.append(key, value.toString())
          }
        }
      })

      await fetch('/api/students/update', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: updateData,
      })

      // Create application
      const appResponse = await fetch('/api/applications/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          packageTier: formData.packageTier,
          preferredPrograms: formData.preferredPrograms,
        }),
      })

      if (!appResponse.ok) {
        throw new Error('Failed to create application')
      }

      const appData = await appResponse.json()

      // Redirect to application details
      router.push(`/dashboard/applications/${appData.id}`)
    } catch (error) {
      console.error('Error submitting application:', error)
      alert('Failed to submit application. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectedPackage = getPackageDetails(formData.packageTier)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold">New Application</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step >= s
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-24 h-1 mx-2 ${
                      step > s ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Package</span>
            <span>Profile</span>
            <span>English</span>
            <span>Review</span>
          </div>
        </div>

        {/* Step 1: Package Selection */}
        {step === 1 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6">Choose Your Package</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {['BASIC', 'STANDARD', 'PREMIUM', 'VIP_GUARANTEE'].map((tier) => {
                const pkg = getPackageDetails(tier)
                return (
                  <div
                    key={tier}
                    onClick={() => setFormData({ ...formData, packageTier: tier })}
                    className={`border-2 rounded-lg p-6 cursor-pointer transition ${
                      formData.packageTier === tier
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">{pkg.name}</h3>
                      {formData.packageTier === tier && (
                        <CheckCircle className="h-6 w-6 text-primary-600" />
                      )}
                    </div>
                    <div className="text-3xl font-bold text-primary-600 mb-2">
                      ${pkg.price}
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Apply to {pkg.universities} universities
                    </p>
                    <ul className="space-y-2 text-sm">
                      {pkg.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Package Details</h4>
              <ul className="text-sm space-y-1">
                {selectedPackage.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              {selectedPackage.guarantee && (
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <p className="text-sm font-medium text-blue-900">
                    Refund Policy:
                  </p>
                  <p className="text-sm text-blue-800">{selectedPackage.refundPolicy}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Education & Profile */}
        {step === 2 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6">Your Profile</h2>

            <div className="space-y-6">
              {/* Current Employment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Employment (Optional)
                </label>
                <input
                  type="text"
                  name="currentEmployment"
                  value={formData.currentEmployment}
                  onChange={handleChange}
                  placeholder="e.g., Software Engineer at Tech Company"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    name="yearsOfExperience"
                    value={formData.yearsOfExperience}
                    onChange={handleChange}
                    min="0"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Interest
                  </label>
                  <select
                    name="fieldOfInterest"
                    value={formData.fieldOfInterest}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select a field</option>
                    <option value="Business">Business</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Education">Education</option>
                    <option value="IT">Information Technology</option>
                    <option value="Nursing">Nursing</option>
                    <option value="Law">Law</option>
                    <option value="Arts">Arts & Humanities</option>
                    <option value="Sciences">Sciences</option>
                  </select>
                </div>
              </div>

              {/* Educational Background */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Educational Background</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Highest Degree
                    </label>
                    <select
                      name="highestDegree"
                      value={formData.highestDegree}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select degree</option>
                      <option value="Bachelor">Bachelor's Degree</option>
                      <option value="Master">Master's Degree</option>
                      <option value="PhD">PhD</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University
                    </label>
                    <input
                      type="text"
                      name="university"
                      value={formData.university}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Major/Field of Study
                    </label>
                    <input
                      type="text"
                      name="major"
                      value={formData.major}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GPA
                    </label>
                    <input
                      type="text"
                      name="gpa"
                      value={formData.gpa}
                      onChange={handleChange}
                      placeholder="e.g., 3.5/4.0"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Graduation Year
                    </label>
                    <input
                      type="number"
                      name="graduationYear"
                      value={formData.graduationYear}
                      onChange={handleChange}
                      min="1980"
                      max={new Date().getFullYear() + 10}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Documents</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CV / Resume
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, 'cvFile')}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    />
                    {formData.cvFile && (
                      <p className="text-sm text-green-600 mt-1">
                        ✓ {formData.cvFile.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Transcript
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, 'transcriptFile')}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    />
                    {formData.transcriptFile && (
                      <p className="text-sm text-green-600 mt-1">
                        ✓ {formData.transcriptFile.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: English Proficiency */}
        {step === 3 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6">English Proficiency</h2>

            <div className="space-y-6">
              {/* English Test Scores */}
              <div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="hasEnglishTest"
                    checked={formData.hasEnglishTest}
                    onChange={handleChange}
                    className="w-5 h-5 text-primary-600"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Do you have any English test scores to share?
                  </span>
                </label>

                {formData.hasEnglishTest && (
                  <div className="mt-4 ml-8 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Test Type
                        </label>
                        <select
                          name="englishTestType"
                          value={formData.englishTestType}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                          <option value="">Select test</option>
                          <option value="TOEFL">TOEFL</option>
                          <option value="IELTS">IELTS</option>
                          <option value="Duolingo">Duolingo English Test</option>
                          <option value="PTE">PTE Academic</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Score
                        </label>
                        <input
                          type="text"
                          name="englishTestScore"
                          value={formData.englishTestScore}
                          onChange={handleChange}
                          placeholder="e.g., 90/120 or 7.0/9.0"
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Upload Test Score (Optional)
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.png"
                        onChange={(e) => handleFileChange(e, 'englishProofFile')}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2"
                      />
                    </div>
                  </div>
                )}
              </div>

              {!formData.hasEnglishTest && (
                <>
                  <div>
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        name="planningToTakeTest"
                        checked={formData.planningToTakeTest}
                        onChange={handleChange}
                        className="w-5 h-5 text-primary-600"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Are you planning to take an English test?
                      </span>
                    </label>

                    {formData.planningToTakeTest && (
                      <div className="mt-4 ml-8">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          When do you plan to take the test?
                        </label>
                        <input
                          type="date"
                          name="testPlannedDate"
                          value={formData.testPlannedDate}
                          onChange={handleChange}
                          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    )}
                  </div>

                  {!formData.planningToTakeTest && (
                    <div>
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          name="preferNoTestSchools"
                          checked={formData.preferNoTestSchools}
                          onChange={handleChange}
                          className="w-5 h-5 text-primary-600"
                        />
                        <span className="text-sm font-medium text-gray-700">
                          Would you prefer universities that don't require specific English tests?
                        </span>
                      </label>
                    </div>
                  )}
                </>
              )}

              {/* Alternative Proof */}
              <div className="border-t pt-6">
                <h3 className="text-base font-semibold mb-4">Alternative English Proof</h3>

                <div className="space-y-3">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="studiedInEnglish"
                      checked={formData.studiedInEnglish}
                      onChange={handleChange}
                      className="w-5 h-5 text-primary-600"
                    />
                    <span className="text-sm text-gray-700">
                      I studied in English (can provide medium of instruction letter)
                    </span>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="workedInEnglish"
                      checked={formData.workedInEnglish}
                      onChange={handleChange}
                      className="w-5 h-5 text-primary-600"
                    />
                    <span className="text-sm text-gray-700">
                      I worked in an English-speaking environment
                    </span>
                  </label>
                </div>
              </div>

              {/* Location & Budget Preferences */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">University Preferences</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Locations
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {['Manila', 'Cebu', 'Davao', 'Iloilo', 'Baguio', 'Cagayan de Oro'].map(
                        (location) => (
                          <label
                            key={location}
                            className="flex items-center space-x-2 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={formData.locationPreference.includes(location)}
                              onChange={() => handleLocationToggle(location)}
                              className="w-4 h-4 text-primary-600"
                            />
                            <span className="text-sm">{location}</span>
                          </label>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range (PHP per semester)
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="number"
                          name="budgetMin"
                          value={formData.budgetMin}
                          onChange={handleChange}
                          min="0"
                          step="10000"
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">Minimum</p>
                      </div>
                      <div>
                        <input
                          type="number"
                          name="budgetMax"
                          value={formData.budgetMax}
                          onChange={handleChange}
                          min="0"
                          step="10000"
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">Maximum</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {step === 4 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6">Review Your Application</h2>

            <div className="space-y-6">
              {/* Package Summary */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2 flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-primary-600" />
                  Package
                </h3>
                <p className="text-gray-700">{selectedPackage.name}</p>
                <p className="text-sm text-gray-600">
                  ${selectedPackage.price} - Apply to {selectedPackage.universities} universities
                </p>
              </div>

              {/* Profile Summary */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-primary-600" />
                  Educational Background
                </h3>
                <div className="text-sm space-y-1 text-gray-700">
                  <p>
                    <strong>Degree:</strong> {formData.highestDegree}
                  </p>
                  <p>
                    <strong>University:</strong> {formData.university}
                  </p>
                  <p>
                    <strong>Major:</strong> {formData.major}
                  </p>
                  <p>
                    <strong>GPA:</strong> {formData.gpa}
                  </p>
                  <p>
                    <strong>Field of Interest:</strong> {formData.fieldOfInterest}
                  </p>
                </div>
              </div>

              {/* English Proficiency Summary */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2 flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-primary-600" />
                  English Proficiency
                </h3>
                <div className="text-sm space-y-1 text-gray-700">
                  {formData.hasEnglishTest ? (
                    <>
                      <p>
                        <strong>Test:</strong> {formData.englishTestType}
                      </p>
                      <p>
                        <strong>Score:</strong> {formData.englishTestScore}
                      </p>
                    </>
                  ) : formData.planningToTakeTest ? (
                    <p>Planning to take test on {formData.testPlannedDate}</p>
                  ) : (
                    <p>Prefer universities without English test requirement</p>
                  )}
                  {formData.studiedInEnglish && <p>✓ Studied in English</p>}
                  {formData.workedInEnglish && <p>✓ Worked in English</p>}
                </div>
              </div>

              {/* Documents */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2 flex items-center">
                  <Upload className="h-5 w-5 mr-2 text-primary-600" />
                  Documents
                </h3>
                <div className="text-sm space-y-1">
                  {formData.cvFile && (
                    <p className="text-green-600">✓ CV: {formData.cvFile.name}</p>
                  )}
                  {formData.transcriptFile && (
                    <p className="text-green-600">
                      ✓ Transcript: {formData.transcriptFile.name}
                    </p>
                  )}
                  {formData.englishProofFile && (
                    <p className="text-green-600">
                      ✓ English Proof: {formData.englishProofFile.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Preferences */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Preferences</h3>
                <div className="text-sm space-y-1 text-gray-700">
                  <p>
                    <strong>Locations:</strong>{' '}
                    {formData.locationPreference.join(', ') || 'Any'}
                  </p>
                  <p>
                    <strong>Budget:</strong> ₱{formData.budgetMin.toLocaleString()} - ₱
                    {formData.budgetMax.toLocaleString()} per semester
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Next Steps</h4>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Submit your application and pay the package fee</li>
                <li>We'll review your profile and match you with suitable universities</li>
                <li>
                  We'll send your application to {selectedPackage.universities} universities
                </li>
                <li>Track responses in your dashboard</li>
                <li>Upon acceptance, pay deposit to secure your spot</li>
              </ol>
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setStep(3)}
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 disabled:bg-gray-400"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
