'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  GraduationCap,
  User,
  FileText,
  Settings,
  LogOut,
  Plus,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [student, setStudent] = useState<any>(null)
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/login')
        return
      }

      // Fetch student profile
      const studentRes = await fetch('/api/students/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!studentRes.ok) {
        throw new Error('Failed to fetch student data')
      }

      const studentData = await studentRes.json()
      setStudent(studentData)

      // Fetch applications
      const appsRes = await fetch('/api/applications/my-applications', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (appsRes.ok) {
        const appsData = await appsRes.json()
        setApplications(appsData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'SUBMITTED':
      case 'PROCESSING':
      case 'UNDER_REVIEW':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'CANCELLED':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-800'
      case 'SUBMITTED':
      case 'PROCESSING':
      case 'UNDER_REVIEW':
        return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold">StudyPH</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">
              Welcome, {student?.firstName}!
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-600 hover:text-red-600"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow p-4">
              <nav className="space-y-2">
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-3 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg"
                >
                  <User className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="flex items-center space-x-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <Settings className="h-5 w-5" />
                  <span>Profile Settings</span>
                </Link>
                <Link
                  href="/dashboard/applications"
                  className="flex items-center space-x-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <FileText className="h-5 w-5" />
                  <span>My Applications</span>
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {student?.firstName}!
              </h1>
              <p className="text-primary-100">
                Your journey to studying in the Philippines starts here.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Applications</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {applications.length}
                    </p>
                  </div>
                  <FileText className="h-12 w-12 text-primary-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">In Progress</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {applications.filter((a) => ['SUBMITTED', 'PROCESSING', 'UNDER_REVIEW'].includes(a.status)).length}
                    </p>
                  </div>
                  <Clock className="h-12 w-12 text-yellow-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Profile Complete</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {student?.cvUrl && student?.transcriptUrl ? '100%' : '50%'}
                    </p>
                  </div>
                  <User className="h-12 w-12 text-green-600" />
                </div>
              </div>
            </div>

            {/* Profile Completion */}
            {(!student?.cvUrl || !student?.transcriptUrl) && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="font-semibold text-yellow-900 mb-2">
                  Complete Your Profile
                </h3>
                <p className="text-yellow-800 text-sm mb-4">
                  Upload your CV and transcripts to start applying to universities.
                </p>
                <Link
                  href="/dashboard/profile"
                  className="inline-block bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700"
                >
                  Complete Profile
                </Link>
              </div>
            )}

            {/* New Application CTA */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Start a New Application</h2>
                  <p className="text-gray-600">
                    Choose a package and apply to multiple universities at once.
                  </p>
                </div>
                <Link
                  href="/dashboard/new-application"
                  className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
                >
                  <Plus className="h-5 w-5" />
                  <span>New Application</span>
                </Link>
              </div>
            </div>

            {/* Recent Applications */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Your Applications</h2>
              {applications.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">
                    You haven't started any applications yet.
                  </p>
                  <Link
                    href="/dashboard/new-application"
                    className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
                  >
                    Start Your First Application
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map((app) => (
                    <Link
                      key={app.id}
                      href={`/dashboard/applications/${app.id}`}
                      className="block border rounded-lg p-4 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          {getStatusIcon(app.status)}
                          <div>
                            <h3 className="font-semibold">
                              {app.applicationNumber}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {app.packageTier.replace('_', ' ')} Package
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                              app.status
                            )}`}
                          >
                            {app.status.replace('_', ' ')}
                          </span>
                          <p className="text-sm text-gray-600 mt-1">
                            {new Date(app.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
