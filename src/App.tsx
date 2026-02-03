import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Zap, 
  Brain, 
  Clock, 
  Users, 
  Shield, 
  ChevronDown,
  Youtube,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Star
} from 'lucide-react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would hit a backend/Supabase
    console.log('Email submitted:', email)
    setSubmitted(true)
    setEmail('')
  }

  const features = [
    {
      icon: <Brain className="feature-icon" />,
      title: "AI That Learns Your Content",
      description: "Looomy learns from your videos, FAQs, and past streams. It answers like you would — because it learns from you."
    },
    {
      icon: <Zap className="feature-icon" />,
      title: "Instant Responses",
      description: "No more repeating 'Check the description!' 50 times. Looomy handles repetitive questions in real-time."
    },
    {
      icon: <Clock className="feature-icon" />,
      title: "Focus on Creating",
      description: "Stop managing chat. Start engaging with your real fans. Let AI handle the basics."
    },
    {
      icon: <Shield className="feature-icon" />,
      title: "You Stay in Control",
      description: "Set boundaries on what Looomy can answer. Review responses. Train it over time."
    },
    {
      icon: <Users className="feature-icon" />,
      title: "Built for YouTube Live",
      description: "Not a Twitch port. Purpose-built for YouTube streamers, educators, and creators."
    },
    {
      icon: <Sparkles className="feature-icon" />,
      title: "Personality, Not Robot",
      description: "Configure Looomy's tone to match yours. Casual, professional, or somewhere in between."
    }
  ]

  const howItWorks = [
    {
      step: "1",
      title: "Connect Your Channel",
      description: "One-click YouTube integration. No coding required."
    },
    {
      step: "2",
      title: "Train Your AI",
      description: "Upload FAQs, link videos, or just chat with Looomy to teach it about you."
    },
    {
      step: "3",
      title: "Go Live",
      description: "Start streaming. Looomy watches chat and responds to questions automatically."
    }
  ]

  const faqs = [
    {
      question: "How is this different from Nightbot?",
      answer: "Nightbot uses static commands (!discord, !socials). Looomy uses AI to understand natural questions and give contextual answers. Someone asks 'what mic do you use?' — Looomy knows, even without a command."
    },
    {
      question: "Will it spam my chat?",
      answer: "No. Looomy has rate limiting and smart filtering. It only responds when helpful, and you control how often it can reply."
    },
    {
      question: "Can I review what it says?",
      answer: "Yes. Full dashboard shows every response. You can correct mistakes and Looomy learns from them."
    },
    {
      question: "What if it says something wrong?",
      answer: "Looomy prefixes responses so viewers know it's AI-assisted. You can also set topics as 'off-limits' so it defers to you."
    },
    {
      question: "Is my data safe?",
      answer: "Your knowledge base stays private. We don't train on your content. You can export or delete everything anytime."
    },
    {
      question: "How much does it cost?",
      answer: "Free tier for small streamers (100 AI responses/month). Pro plans starting at $9/month for unlimited. Fair pricing for creators, not enterprise."
    }
  ]

  const testimonials = [
    {
      quote: "I used to spend half my stream saying 'check the description'. Now I actually talk to my audience.",
      author: "Tech Educator",
      role: "50K subscribers"
    },
    {
      quote: "Looomy handles the 'what language is this?' questions so I can focus on actually coding.",
      author: "Coding Streamer",
      role: "25K subscribers"
    },
    {
      quote: "My mods love it. Less work for them, better experience for viewers.",
      author: "Gaming Creator",
      role: "100K subscribers"
    }
  ]

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-content">
          <div className="logo">
            <Youtube className="logo-icon" />
            <span>Looomy</span>
          </div>
          <a href="#waitlist" className="nav-cta">Join Waitlist</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="badge">
            <Sparkles size={14} />
            <span>AI-Powered Chat for YouTube Live</span>
          </div>
          <h1>Stop Repeating Yourself.<br />Start Streaming.</h1>
          <p className="hero-subtitle">
            Looomy is your AI co-pilot for YouTube Live. It learns your content, 
            answers repetitive questions, and lets you focus on what matters — your audience.
          </p>
          <div className="hero-cta">
            <a href="#waitlist" className="btn-primary">
              Join the Waitlist
              <ArrowRight size={18} />
            </a>
            <span className="cta-note">Free for early adopters</span>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">0</span>
              <span className="stat-label">Commands to memorize</span>
            </div>
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Questions answered</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Your voice, your style</span>
            </div>
          </div>
        </motion.div>
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="chat-demo">
            <div className="chat-header">
              <div className="chat-dot red"></div>
              <div className="chat-dot yellow"></div>
              <div className="chat-dot green"></div>
              <span>Live Chat</span>
            </div>
            <div className="chat-messages">
              <div className="chat-message viewer">
                <span className="viewer-name">@viewer123</span>
                <span>what editor do you use?</span>
              </div>
              <div className="chat-message ai">
                <span className="ai-badge">
                  <Sparkles size={12} />
                  Looomy
                </span>
                <span>I use VS Code with the Dracula theme! Check the description for my full setup list 🎨</span>
              </div>
              <div className="chat-message viewer">
                <span className="viewer-name">@newbie_dev</span>
                <span>is this react or vue?</span>
              </div>
              <div className="chat-message ai">
                <span className="ai-badge">
                  <Sparkles size={12} />
                  Looomy
                </span>
                <span>This is React with TypeScript! Great question — stick around, I'll explain the setup in a few minutes.</span>
              </div>
              <div className="chat-message viewer typing">
                <span className="viewer-name">@curious_cat</span>
                <span>how long have you been coding...</span>
                <span className="typing-indicator">
                  <span></span><span></span><span></span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="problem">
        <div className="container">
          <motion.div 
            className="problem-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Streaming Shouldn't Feel Like Customer Support</h2>
            <div className="problem-grid">
              <div className="problem-card">
                <MessageSquare className="problem-icon" />
                <h3>"What mic is that?"</h3>
                <p>Asked 47 times last stream. You've answered it 47 times before.</p>
              </div>
              <div className="problem-card">
                <MessageSquare className="problem-icon" />
                <h3>"Link to your GitHub?"</h3>
                <p>It's in the description. It's always in the description.</p>
              </div>
              <div className="problem-card">
                <MessageSquare className="problem-icon" />
                <h3>"What language is this?"</h3>
                <p>You said it 5 minutes ago. And in the title. And the thumbnail.</p>
              </div>
            </div>
            <p className="problem-solution">
              <strong>Looomy remembers so you don't have to.</strong> Your AI handles the repetitive stuff. 
              You handle the real conversations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Everything You Need. Nothing You Don't.</h2>
            <p>Built by a streamer who got tired of saying "check the description."</p>
          </motion.div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {feature.icon}
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Three Steps to Smarter Streams</h2>
          </motion.div>
          <div className="steps">
            {howItWorks.map((item, index) => (
              <motion.div 
                key={index}
                className="step"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Creators Love Looomy</h2>
          </motion.div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                className="testimonial-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p>"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.author}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="pricing">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Fair Pricing for Creators</h2>
            <p>No enterprise BS. No hidden fees. Just honest pricing.</p>
          </motion.div>
          <div className="pricing-grid">
            <motion.div 
              className="pricing-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>Free</h3>
              <div className="price">$0<span>/month</span></div>
              <ul>
                <li><CheckCircle2 size={16} /> 100 AI responses/month</li>
                <li><CheckCircle2 size={16} /> Basic knowledge base</li>
                <li><CheckCircle2 size={16} /> YouTube integration</li>
                <li><CheckCircle2 size={16} /> Community support</li>
              </ul>
              <span className="pricing-note">Perfect for small streamers</span>
            </motion.div>
            <motion.div 
              className="pricing-card featured"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="featured-badge">Most Popular</div>
              <h3>Pro</h3>
              <div className="price">$9<span>/month</span></div>
              <ul>
                <li><CheckCircle2 size={16} /> Unlimited AI responses</li>
                <li><CheckCircle2 size={16} /> Custom knowledge base</li>
                <li><CheckCircle2 size={16} /> Response analytics</li>
                <li><CheckCircle2 size={16} /> Priority support</li>
                <li><CheckCircle2 size={16} /> Custom AI personality</li>
              </ul>
              <span className="pricing-note">For serious creators</span>
            </motion.div>
            <motion.div 
              className="pricing-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3>Team</h3>
              <div className="price">$29<span>/month</span></div>
              <ul>
                <li><CheckCircle2 size={16} /> Everything in Pro</li>
                <li><CheckCircle2 size={16} /> Multiple mod accounts</li>
                <li><CheckCircle2 size={16} /> Advanced analytics</li>
                <li><CheckCircle2 size={16} /> API access</li>
                <li><CheckCircle2 size={16} /> White-label option</li>
              </ul>
              <span className="pricing-note">For teams & agencies</span>
            </motion.div>
          </div>
          <p className="pricing-footer">
            <strong>Early adopters get Pro features free for 3 months.</strong> Join the waitlist.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq" id="faq">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Questions? We've Got Answers.</h2>
          </motion.div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                className={`faq-item ${openFaq === index ? 'open' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <button 
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`faq-chevron ${openFaq === index ? 'rotated' : ''}`} />
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Waitlist Section */}
      <section className="cta" id="waitlist">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Stream Smarter?</h2>
            <p>Join the waitlist. Be first in line when we launch.</p>
            {submitted ? (
              <div className="success-message">
                <CheckCircle2 size={24} />
                <span>You're on the list! We'll be in touch soon.</span>
              </div>
            ) : (
              <form className="waitlist-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary">
                  Join Waitlist
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
            <p className="privacy-note">No spam. Just launch updates. Unsubscribe anytime.</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">
                <Youtube className="logo-icon" />
                <span>Looomy</span>
              </div>
              <p>AI co-pilot for YouTube Live streamers.</p>
            </div>
            <div className="footer-links">
              <a href="#features">Features</a>
              <a href="#faq">FAQ</a>
              <a href="https://twitter.com/aaveggupta" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="mailto:hello@looomy.com">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Looomy. Built with 💜 for creators.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
