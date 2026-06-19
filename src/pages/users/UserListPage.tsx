import React, { useState } from 'react'
import { Plus, Search, User, Edit2, Trash2, Shield } from 'lucide-react'
import { users as mockUsers } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { StatusBadge } from '../../components/data-display/StatusBadge'
import { Badge } from '../../components/ui/Badge'

const ROLE_COLOR: Record<string, any> = {
  SUPER_ADMIN: 'purple',
  COMPANY_ADMIN: 'blue',
  BRANCH_USER: 'teal',
}

export const UserListPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [data, setData] = useState(mockUsers)
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    role: 'BRANCH_USER',
    password: '',
  })

  const set = (k: keyof typeof form) => (v: string) => setForm((p) => ({ ...p, [k]: v }))

  const filtered = data.filter(
    (u) =>
      u.full_name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!form.full_name || !form.email) return
    setData((p) => [
      ...p,
      {
        ...form,
        uuid: `USR-00${p.length + 1}`,
        company_uuid: 'COM-001',
        company_name: 'Retail Corp',
        branch_uuid: null,
        status: 'ACTIVE' as const,
        created: new Date().toISOString().slice(0, 10),
      },
    ])
    setForm({ full_name: '', email: '', phone: '', role: 'BRANCH_USER', password: '' })
    setShowModal(false)
  }

  return (
    <PageWrapper
      title="Users"
      subtitle={`${data.length} users`}
      action={
        <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>
          Add User
        </Button>
      }
    >
      <Card>
        <div className="p-4 border-b border-dark-500/40">
          <Input
            placeholder="Search users…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['User', 'Email', 'Company', 'Role', 'Status', 'Created', 'Actions'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr
                  key={u.uuid}
                  className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-brand-500/15 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold text-brand-400">
                          {u.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{u.full_name}</p>
                        <p className="text-xs text-gray-500">{u.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-400 text-xs">{u.email}</td>
                  <td className="px-4 py-3.5 text-gray-300 text-xs">{u.company_name}</td>
                  <td className="px-4 py-3.5">
                    <Badge color={ROLE_COLOR[u.role] || 'gray'} size="sm">
                      {u.role.replace('_', ' ')}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={u.status} />
                  </td>
                  <td className="px-4 py-3.5 text-gray-500 text-xs">{u.created}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg text-gray-500 hover:text-brand-400 hover:bg-brand-500/10 transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-10">No users found</p>
          )}
        </div>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Create User</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Full Name"
            value={form.full_name}
            onChange={(e) => set('full_name')(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => set('email')(e.target.value)}
            required
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => set('phone')(e.target.value)}
          />
          <Select
            label="Role"
            value={form.role}
            onChange={set('role')}
            options={[
              { value: 'COMPANY_ADMIN', label: 'Company Admin' },
              { value: 'BRANCH_USER', label: 'Branch User' },
            ]}
          />
          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => set('password')(e.target.value)}
            required
          />
        </div>
      </Modal>
    </PageWrapper>
  )
}
