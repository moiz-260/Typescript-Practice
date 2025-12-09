import { useState } from 'react'
import './form.css'

export default function MinimalForm(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    // Normally you'd send to an API. We'll just simulate success.
    console.log({name,email,message,consent})
    setSubmitted(true)
    setTimeout(()=> setSubmitted(false), 3500)
  }

  return (
    <div className="form-page">
      <form className="minimal-form" onSubmit={handleSubmit} noValidate>
        <h1 className="form-title">Get early access</h1>
        <p className="form-sub">Join our list for new drops and exclusive offers.</p>

        <label className="field">
          <span className="label-text">Full name</span>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} type="text" name="name" placeholder="Jane Doe" required />
        </label>

        <label className="field">
          <span className="label-text">Email</span>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" name="email" placeholder="you@example.com" required />
        </label>

        <label className="field">
          <span className="label-text">Message (optional)</span>
          <textarea className="input textarea" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us what you love" />
        </label>

        <label className="consent">
          <input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
          <span>I agree to receive emails and updates.</span>
        </label>

        <div className="actions">
          <button className="submit" type="submit">{submitted ? 'Thanks — Saved' : 'Request Access'}</button>
          <button type="button" className="secondary" onClick={()=>{setName('');setEmail('');setMessage('');setConsent(false)}}>Reset</button>
        </div>

        <p className="hint">We respect your privacy — unsubscribe anytime.</p>
      </form>
    </div>
  )
}
