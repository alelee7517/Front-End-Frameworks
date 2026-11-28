import { useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [displayMessage, setDisplayMessage] = useState('Hello World')

  function showMessage() {
    setDisplayMessage(message)
  }

  return (
    <div className="container">
      <h1>React Message App</h1>

      <label htmlFor="message">Message to Display</label>

      <input
        id="message"
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Enter your message"
      />

      <button onClick={showMessage}>Display Message</button>

      <h2>{displayMessage}</h2>
    </div>
  )
}

export default App