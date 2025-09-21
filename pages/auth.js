import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Auth() {
  const [tab, setTab] = useState('login')
  const [form, setForm] = useState({})
  const [error, setError] = useState('')
  const [passwordStrength, setPasswordStrength] = useState({ label: '', color: '', width: '0%' })
  const router = useRouter()

  function handleLogin(e) {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Invalid email or password')
      return
    }
    router.push('/') // redirect to home page
  }

  function handleRegister(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('Please fill all fields')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    router.push('/') // redirect to home page
  }

  function checkPasswordStrength(password) {
    let strength = 0
    if (password.length >= 6) strength++
    if (password.length >= 10) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++

    if (strength <= 2) {
      setPasswordStrength({ label: 'Weak', color: 'bg-red-500', width: '33%' })
    } else if (strength <= 4) {
      setPasswordStrength({ label: 'Medium', color: 'bg-yellow-500', width: '66%' })
    } else {
      setPasswordStrength({ label: 'Strong', color: 'bg-green-500', width: '100%' })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-100">
      <div className="max-w-md w-full bg-white p-6 rounded-xl shadow-lg">
        {/* Tabs */}
        <div className="flex gap-3 mb-4">
          <button
            className={`px-4 py-2 rounded ${tab === 'login' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
            onClick={() => { setTab('login'); setError('') }}
          >
            Login
          </button>
          <button
            className={`px-4 py-2 rounded ${tab === 'register' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
            onClick={() => { setTab('register'); setError('') }}
          >
            Register
          </button>
        </div>

        {/* Error */}
        {error && <div className="bg-red-50 text-red-700 p-2 rounded mb-3">{error}</div>}

        {/* Login Form */}
        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="text-sm">Email</label>
              <input
                type="email"
                className="w-full mt-1 p-3 border rounded"
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm">Password</label>
              <input
                type="password"
                className="w-full mt-1 p-3 border rounded"
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded">
              Login
            </button>
          </form>
        ) : (
          /* Register Form */
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="text-sm">Full Name</label>
              <input
                type="text"
                className="w-full mt-1 p-3 border rounded"
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm">Email</label>
              <input
                type="email"
                className="w-full mt-1 p-3 border rounded"
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm">Create a password</label>
              <input
                type="password"
                className="w-full mt-1 p-3 border rounded"
                onChange={e => {
                  setForm({ ...form, password: e.target.value })
                  checkPasswordStrength(e.target.value)
                }}
              />
              {/* Password Strength Bar */}
              {form.password && (
                <div className="mt-1">
                  <div className="h-2 w-full bg-gray-200 rounded">
                    <div
                      className={`${passwordStrength.color} h-2 rounded`}
                      style={{ width: passwordStrength.width }}
                    ></div>
                  </div>
                  <div className="text-xs mt-1">{passwordStrength.label}</div>
                </div>
              )}
            </div>
            <div>
              <label className="text-sm">Confirm password</label>
              <input
                type="password"
                className="w-full mt-1 p-3 border rounded"
                onChange={e => setForm({ ...form, confirm: e.target.value })}
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded">
              Create Account
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
