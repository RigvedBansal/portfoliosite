'use client'
import { useState } from 'react'
import { profile } from '@/data/profile'

export function Email() {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy')
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={'mailto:' + profile.email} className="address">
        {profile.email}
      </a>
      <button type="button" onClick={copy} className="pill" aria-live="polite">
        {status || 'Copy email'}
      </button>
    </div>
  )
}
