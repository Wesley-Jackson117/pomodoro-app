import React, { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [sessionLength, setSessionLength] = useState(25)
  const [breakLength, setBreakLength] = useState(5)
  const [sessionInput, setSessionInput] = useState('25')
  const [breakInput, setBreakInput] = useState('5')
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const [isWorkSession, setIsWorkSession] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    let interval = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false)
      setShowModal(true)
    }

    return () => clearInterval(interval)
  }, [isActive, timeLeft])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartPause = () => {
    setIsActive(!isActive)
  }

  const handleReset = () => {
    setIsActive(false)
    setShowModal(false)
    if (isWorkSession) {
      setTimeLeft(sessionLength * 60)
    } else {
      setTimeLeft(breakLength * 60)
    }
  }

  const updateSessionTime = (value, workMode) => {
    const valueNumber = Math.max(1, Math.min(60, value))
    if (workMode) {
      setSessionLength(valueNumber)
      if (isWorkSession && !isActive) {
        setTimeLeft(valueNumber * 60)
      }
    } else {
      setBreakLength(valueNumber)
      if (!isWorkSession && !isActive) {
        setTimeLeft(valueNumber * 60)
      }
    }
  }

  const handleSessionLengthChange = (e) => {
    const rawValue = e.target.value
    if (!/^\d*$/.test(rawValue)) return
    setSessionInput(rawValue)
    if (rawValue !== '') {
      updateSessionTime(parseInt(rawValue, 10), true)
    }
  }

  const handleSessionLengthBlur = () => {
    if (sessionInput === '') {
      setSessionInput(sessionLength.toString())
    } else {
      const value = Math.max(1, Math.min(60, parseInt(sessionInput, 10) || sessionLength))
      setSessionInput(value.toString())
      updateSessionTime(value, true)
    }
  }

  const handleBreakLengthChange = (e) => {
    const rawValue = e.target.value
    if (!/^\d*$/.test(rawValue)) return
    setBreakInput(rawValue)
    if (rawValue !== '') {
      updateSessionTime(parseInt(rawValue, 10), false)
    }
  }

  const handleBreakLengthBlur = () => {
    if (breakInput === '') {
      setBreakInput(breakLength.toString())
    } else {
      const value = Math.max(1, Math.min(60, parseInt(breakInput, 10) || breakLength))
      setBreakInput(value.toString())
      updateSessionTime(value, false)
    }
  }

  const handleModalAction = () => {
    setShowModal(false)
    if (isWorkSession) {
      setIsWorkSession(false)
      setTimeLeft(breakLength * 60)
    } else {
      setIsWorkSession(true)
      setTimeLeft(sessionLength * 60)
    }
    setIsActive(true)
  }

  const handleModeSwitch = (work) => {
    setIsWorkSession(work)
    setIsActive(false)
    setShowModal(false)
    setTimeLeft((work ? sessionLength : breakLength) * 60)
  }

  return (
    <div className="app-wrapper">
      <header className="header">
        <h1>Pomodoro Timer</h1>
      </header>

      <main className="focus-area">
        <div className="circle-card">
          <div className="session-label">
            {isWorkSession ? 'Work Session' : 'Break Session'}
          </div>
          <div className="timer-value">{formatTime(timeLeft)}</div>
          <div className={`mode-pill ${isWorkSession ? 'work' : 'break'}`}>
            {isWorkSession ? 'Work Mode' : 'Break Mode'}
          </div>
        </div>
      </main>

      <section className="controls-section">
        <div className="mode-toggle">
          <span>Mode:</span>
          <button
            className={`mode-btn ${isWorkSession ? 'active' : ''}`}
            onClick={() => handleModeSwitch(true)}
            disabled={showModal}
          >
            Work
          </button>
          <button
            className={`mode-btn ${!isWorkSession ? 'active' : ''}`}
            onClick={() => handleModeSwitch(false)}
            disabled={showModal}
          >
            Break
          </button>
        </div>

        <div className="controls">
          <button
            className="btn btn-primary"
            onClick={handleStartPause}
            disabled={showModal}
          >
            {isActive ? 'Pause' : 'Start'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={showModal}
          >
            Reset
          </button>
        </div>

        <div className="inputs-container">
          <div className="input-group">
            <label htmlFor="session-input">Work Time (min)</label>
            <input
              id="session-input"
              type="number"
              min="1"
              max="60"
              value={sessionInput}
              onChange={handleSessionLengthChange}
              onBlur={handleSessionLengthBlur}
              disabled={isActive}
              placeholder="1-60"
            />
          </div>
          <div className="input-group">
            <label htmlFor="break-input">Break Time (min)</label>
            <input
              id="break-input"
              type="number"
              min="1"
              max="60"
              value={breakInput}
              onChange={handleBreakLengthChange}
              onBlur={handleBreakLengthBlur}
              disabled={isActive}
              placeholder="1-60"
            />
          </div>
        </div>
      </section>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal-title">
              {isWorkSession ? '✓ Break Time!' : '✓ Back to Work!'}
            </h2>
            <p className="modal-message">
              {isWorkSession
                ? 'Great work! Time to take a break and recharge.'
                : 'Ready to continue? Let\'s get back to it!'}
            </p>
            <button
              className="btn btn-modal"
              onClick={handleModalAction}
            >
              {isWorkSession ? 'Start Break' : 'Start Work'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
