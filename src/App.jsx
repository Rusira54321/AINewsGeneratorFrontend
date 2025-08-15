import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { 
  FileText, 
  Download,
  Loader2, 
  CheckCircle, 
  AlertCircle,
  Sparkles,
  Globe,
  Calendar
} from 'lucide-react'
import './App.css'

function App() {
  const [topic, setTopic] = useState('')
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear().toString())
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPdf, setGeneratedPdf] = useState(null)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  const generateNews = async (e) => {
    e.preventDefault()
    
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setIsGenerating(true)
    setError('')
    setStatus('Starting news generation...')
    setGeneratedPdf(null)

    try {
      const response = await axios.post('https://ainewsbackend.onrender.com/generate-news', {
        topic: topic.trim(),
        current_year: currentYear
      })

      setStatus('News generated successfully!')
      setGeneratedPdf(response.data.pdf_filename)
      
      
    } catch (err) {
      setError(err.response?.data?.detail || 'Error generating news')
      setStatus('')
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadPdf = async (filename) => {
    try {
      const response = await axios.get(`https://ainewsbackend.onrender.com/download-pdf/${filename}`, {
        responseType: 'blob'
      })
      
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', filename)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      setError('Error downloading PDF')
    }
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Sparkles className="logo-icon" />
            <h1>AI News Generator</h1>
          </div>
          <p>Generate news articles using artificial intelligence</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        <div className="container">
          {/* News Generation Form */}
          <section className="card generation-section">
            <div className="card-header">
              <FileText className="card-icon" />
              <h2>Generate News Article</h2>
            </div>
            
            <form onSubmit={generateNews} className="form">
              <div className="form-group">
                <label htmlFor="topic">
                  <Globe className="input-icon" />
                  Topic
                </label>
                <input
                  type="text"
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter a topic (e.g., artificial intelligence trends)"
                  disabled={isGenerating}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="currentYear">
                  <Calendar className="input-icon" />
                  Current Year
                </label>
                <input
                  type="text"
                  id="currentYear"
                  value={currentYear}
                  onChange={(e) => setCurrentYear(e.target.value)}
                  disabled={isGenerating}
                />
              </div>

              <button 
                type="submit" 
                disabled={isGenerating || !topic.trim()}
                className="btn btn-primary"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="btn-icon spinning" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="btn-icon" />
                    Generate News
                  </>
                )}
              </button>
            </form>

            {/* Status Messages */}
            {status && (
              <div className="message message-info">
                <CheckCircle className="message-icon" />
                {status}
              </div>
            )}
            
            {error && (
              <div className="message message-error">
                <AlertCircle className="message-icon" />
                {error}
              </div>
            )}

            {/* Success Message */}
            {generatedPdf && (
              <div className="message message-success">
                <CheckCircle className="message-icon" />
                <div>
                  <p>News article generated successfully!</p>
                  <button 
                    onClick={() => downloadPdf(generatedPdf)}
                    className="btn btn-success"
                  >
                    <Download className="btn-icon" />
                    Download PDF
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className="footer">
            <p>AI News Generator - Powered by CrewAI</p>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
