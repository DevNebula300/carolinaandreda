import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

const PASSWORD = 'DREAM'

interface Props {
  onUnlock: () => void
}

export default function PasswordGate({ onUnlock }: Props) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.trim() === PASSWORD) {
      onUnlock()
      navigate('/', { replace: true })
    } else {
      setError('Incorrect password. Please try again.')
    }
  }

  return (
    <div className="password-gate">
      <div className="password-gate__inner">
        <img
          src="/danysof4.png"
          alt=""
          className="password-gate__icon"
          aria-hidden
        />
        <h1 className="password-gate__title">
          LOVE CELEBRATION INSIDE A LUCID DREAM
        </h1>
        <form onSubmit={handleSubmit} className="password-gate__form">
          <div className="password-gate__input-wrap">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="password-gate__input"
              autoFocus
              autoComplete="current-password"
            />
            <button type="submit" className="password-gate__btn" aria-label="Submit">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          {error && <p className="password-gate__error">{error}</p>}
        </form>
      </div>
    </div>
  )
}
