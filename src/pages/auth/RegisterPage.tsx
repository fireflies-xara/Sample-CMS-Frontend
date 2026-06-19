import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building2, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ company: '', name: '', email: '', password: '', confirm: '' })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    navigate('/login')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-1">Create an account</h2>
      <p className="text-gray-400 mb-8">Get started with XARA Platform</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input label="Company Name" placeholder="Acme Corp" value={form.company} onChange={set('company')}
          leftIcon={<Building2 className="w-4 h-4" />} required />
        <Input label="Full Name" placeholder="Jane Smith" value={form.name} onChange={set('name')}
          leftIcon={<User className="w-4 h-4" />} required />
        <Input label="Email" type="email" placeholder="jane@company.com" value={form.email} onChange={set('email')}
          leftIcon={<Mail className="w-4 h-4" />} required />
        <Input label="Password" type="password" placeholder="Min. 8 characters" value={form.password} onChange={set('password')}
          leftIcon={<Lock className="w-4 h-4" />} required />
        <Input label="Confirm Password" type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')}
          leftIcon={<Lock className="w-4 h-4" />} required />

        <Button type="submit" loading={loading} size="lg" rightIcon={<ArrowRight className="w-4 h-4" />} className="mt-2 w-full">
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">Sign in</Link>
      </p>
    </div>
  )
}
