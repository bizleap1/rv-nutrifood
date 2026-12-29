import { useState } from 'react';
import { Bell, Check } from 'lucide-react';

const NOTIFY_ENDPOINT = import.meta.env.VITE_NOTIFY_ENDPOINT || '';

const NotifyMeButton = ({ productName }) => {
  const [expanded, setExpanded] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error | unconfigured
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    if (!NOTIFY_ENDPOINT) {
      setStatus('unconfigured');
      setMessage('Form service not connected yet (set VITE_NOTIFY_ENDPOINT).');
      return;
    }

    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch(NOTIFY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          email: trimmed,
          product: productName,
          source: 'RV Nutrifoods Coming Soon'
        })
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
      setMessage("You're on the list! We'll notify you on launch.");
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Could not subscribe right now. Please try again.');
    }
  };

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setExpanded(true);
        }}
        className="notify-me-trigger"
      >
        <Bell size={14} />
        Notify Me
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
      className="notify-me-form"
      noValidate
    >
      {status === 'success' ? (
        <div className="notify-me-feedback is-success" role="status">
          <Check size={14} />
          <span>{message}</span>
        </div>
      ) : (
        <>
          <div className="notify-me-row">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') {
                  setStatus('idle');
                  setMessage('');
                }
              }}
              placeholder="Enter your email"
              aria-label={`Email to be notified about ${productName}`}
              className="notify-me-input"
              required
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="notify-me-submit"
            >
              {status === 'loading' ? '...' : 'Notify'}
            </button>
          </div>
          {message && (
            <p
              className={`notify-me-feedback ${status === 'error' || status === 'unconfigured' ? 'is-error' : ''}`}
              role="alert"
            >
              {message}
            </p>
          )}
        </>
      )}
    </form>
  );
};

export default NotifyMeButton;
