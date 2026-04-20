import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Zap, TrendingUp, Shield, Cpu, Globe, Clock,
  ChevronRight, Play, Star, Check, ArrowRight,
  Menu, X, BarChart3, Lock, Activity, Award
} from 'lucide-react'
import performanceChart from './assets/performance-chart.png'
import './App.css'

// Orb Component - Central visual element
const Orb = () => {
  return (
    <div className="orb-container">
      <div className="orb-core"></div>
      <div className="orb-ring ring-1"></div>
      <div className="orb-ring ring-2"></div>
      <div className="orb-ring ring-3"></div>
      <div className="orb-particles"></div>
    </div>
  )
}

// Navigation
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo">
          <div className="logo-orb"></div>
          <span>Quantum<span className="gradient-text">Trade</span></span>
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#algorithm">Algorithm</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Reviews</a>
        </div>

        <div className="nav-actions">
          <button className="btn btn-ghost">Sign In</button>
          <button className="btn btn-primary">Get Started</button>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#algorithm" onClick={() => setMobileMenuOpen(false)}>Algorithm</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
          <div className="mobile-actions">
            <button className="btn btn-ghost">Sign In</button>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </motion.div>
      )}
    </nav>
  )
}

// Hero Section
const Hero = () => {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section className="hero">
      <div className="hero-bg-effects">
        <div className="grid-overlay"></div>
        <div className="glow-spot glow-spot-1"></div>
        <div className="glow-spot glow-spot-2"></div>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Zap size={16} />
          <span>AI-Powered Trading Algorithm v3.0</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Trade Smarter with
          <br />
          <span className="gradient-text glow-text">Quantum Intelligence</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Our revolutionary neural network algorithm analyzes 10,000+ market signals
          per second to execute trades with 94.7% accuracy.
        </motion.p>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="stat">
            <div className="stat-value">$2.4B+</div>
            <div className="stat-label">Volume Traded</div>
          </div>
          <div className="stat">
            <div className="stat-value">94.7%</div>
            <div className="stat-label">Win Rate</div>
          </div>
          <div className="stat">
            <div className="stat-value">50K+</div>
            <div className="stat-label">Active Users</div>
          </div>
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <button className="btn btn-primary btn-large">
            Start Trading Now
            <ArrowRight size={20} />
          </button>
          <button className="btn btn-secondary btn-large">
            <Play size={20} />
            Watch Demo
          </button>
        </motion.div>
      </div>

      <motion.div className="hero-orb" style={{ y, opacity }}>
        <div className="performance-chart-container">
          <div className="chart-header">
            <div className="chart-title">
              <Award className="chart-icon" />
              <span>QuantumTrade ORB Sniper v3.0</span>
            </div>
            <div className="chart-badge">Live Performance</div>
          </div>
          <div className="chart-metrics">
            <div className="metric">
              <div className="metric-label">Total P&L</div>
              <div className="metric-value positive">+$107,755.00</div>
              <div className="metric-percent">+107.76%</div>
            </div>
            <div className="metric">
              <div className="metric-label">Win Rate</div>
              <div className="metric-value">76.10%</div>
              <div className="metric-sub">672/883 trades</div>
            </div>
            <div className="metric">
              <div className="metric-label">Profit Factor</div>
              <div className="metric-value">1.316</div>
            </div>
          </div>
          <div className="chart-image-wrapper">
            <img src={performanceChart} alt="Performance Chart" className="performance-chart" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

// Features Section
const Features = () => {
  const features = [
    {
      icon: <Cpu size={28} />,
      title: "Neural Network Core",
      description: "Deep learning algorithm that adapts to market conditions in real-time",
      color: "#00ff88"
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Predictive Analytics",
      description: "Forecast price movements up to 4 hours ahead with 89% accuracy",
      color: "#00d4ff"
    },
    {
      icon: <Shield size={28} />,
      title: "Risk Management",
      description: "Automatic stop-loss and position sizing to protect your capital",
      color: "#ff6b6b"
    },
    {
      icon: <Activity size={28} />,
      title: "Real-Time Execution",
      description: "Sub-millisecond trade execution across 15+ exchanges",
      color: "#ffe66d"
    },
    {
      icon: <Globe size={28} />,
      title: "Global Markets",
      description: "Trade stocks, crypto, forex, and commodities from one platform",
      color: "#a855f7"
    },
    {
      icon: <Clock size={28} />,
      title: "24/7 Operation",
      description: "Never miss an opportunity with round-the-clock automated trading",
      color: "#00ff88"
    }
  ]

  return (
    <section id="features" className="features">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">FEATURES</span>
          <h2>Why QuantumTrade <span className="gradient-text">Dominates</span></h2>
          <p>Our algorithm combines cutting-edge AI with decades of trading expertise</p>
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
              whileHover={{ y: -5 }}
            >
              <div className="feature-icon" style={{ color: feature.color }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Algorithm Section
const Algorithm = () => {
  const steps = [
    { number: "01", title: "Data Ingestion", desc: "Collects 10,000+ market signals per second" },
    { number: "02", title: "Pattern Recognition", desc: "Neural network identifies profitable patterns" },
    { number: "03", title: "Risk Assessment", desc: "Evaluates trade risk using 50+ parameters" },
    { number: "04", title: "Execution", desc: "Executes trades in sub-millisecond latency" }
  ]

  return (
    <section id="algorithm" className="algorithm">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">THE ALGORITHM</span>
          <h2>Powered by <span className="gradient-text">Quantum AI</span></h2>
        </motion.div>

        <div className="algorithm-content">
          <motion.div
            className="algorithm-visual"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="algorithm-orb">
              <Orb />
            </div>
            <div className="algorithm-stats">
              <div className="algo-stat">
                <BarChart3 size={24} />
                <div>
                  <div className="value">10K+</div>
                  <div className="label">Signals/sec</div>
                </div>
              </div>
              <div className="algo-stat">
                <Lock size={24} />
                <div>
                  <div className="value">256-bit</div>
                  <div className="label">Encryption</div>
                </div>
              </div>
              <div className="algo-stat">
                <Activity size={24} />
                <div>
                  <div className="value">&lt;1ms</div>
                  <div className="label">Latency</div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="algorithm-steps">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="algorithm-step"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <span className="step-number">{step.number}</span>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Pricing Section
const Pricing = () => {
  const [annual, setAnnual] = useState(true)

  const plans = [
    {
      name: "Starter",
      price: annual ? 49 : 59,
      description: "Perfect for beginning traders",
      features: [
        "Up to $10K trading volume",
        "Basic algorithm signals",
        "5 concurrent positions",
        "Email support",
        "Mobile app access"
      ],
      highlighted: false
    },
    {
      name: "Professional",
      price: annual ? 149 : 179,
      description: "For serious traders",
      features: [
        "Up to $100K trading volume",
        "Advanced algorithm + AI insights",
        "20 concurrent positions",
        "Priority 24/7 support",
        "API access",
        "Custom risk parameters",
        "Backtesting tools"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: annual ? 499 : 599,
      description: "Institutional grade",
      features: [
        "Unlimited trading volume",
        "Full algorithm suite",
        "Unlimited positions",
        "Dedicated account manager",
        "Custom integrations",
        "White-label options",
        "SLA guarantee",
        "On-premise deployment"
      ],
      highlighted: false
    }
  ]

  return (
    <section id="pricing" className="pricing">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">PRICING</span>
          <h2>Simple, <span className="gradient-text">Transparent</span> Pricing</h2>
          <p>Choose the plan that fits your trading needs</p>
        </motion.div>

        <div className="pricing-toggle">
          <span className={!annual ? 'active' : ''}>Monthly</span>
          <button
            className="toggle-switch"
            onClick={() => setAnnual(!annual)}
          >
            <div className="toggle-knob" style={{ transform: annual ? 'translateX(24px)' : '' }} />
          </button>
          <span className={annual ? 'active' : ''}>Annual <span className="save-badge">Save 20%</span></span>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {plan.highlighted && <div className="popular-badge">Most Popular</div>}
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <p className="pricing-description">{plan.description}</p>
              </div>
              <div className="pricing-price">
                <span className="currency">$</span>
                <span className="amount">{plan.price}</span>
                <span className="period">/month</span>
              </div>
              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Check size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} btn-full`}>
                Get Started
                <ChevronRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      name: "Michael Chen",
      role: "Day Trader",
      avatar: "MC",
      content: "QuantumTrade's algorithm is unlike anything I've used. My returns increased 340% in just 6 months.",
      rating: 5
    },
    {
      name: "Sarah Johnson",
      role: "Portfolio Manager",
      avatar: "SJ",
      content: "The risk management features alone are worth it. I can finally sleep knowing my positions are protected.",
      rating: 5
    },
    {
      name: "David Park",
      role: "Crypto Investor",
      avatar: "DP",
      content: "Best trading bot on the market. The AI predictions are scary accurate. Highly recommend the Pro plan.",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="testimonials">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">TESTIMONIALS</span>
          <h2>Trusted by <span className="gradient-text">50,000+</span> Traders</h2>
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
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#ffe66d" color="#ffe66d" />
                ))}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Start <span className="gradient-text">Trading Smarter?</span></h2>
          <p>Join 50,000+ traders using QuantumTrade today</p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-large">
              Start Free Trial
              <ArrowRight size={20} />
            </button>
            <p className="cta-note">14-day free trial · No credit card required</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="logo">
            <div className="logo-orb"></div>
            <span>Quantum<span className="gradient-text">Trade</span></span>
          </div>
          <p>Revolutionizing trading with AI-powered algorithms.</p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#algorithm">Algorithm</a>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>
          <div className="footer-column">
            <h4>Resources</h4>
            <a href="#">Documentation</a>
            <a href="#">API</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 QuantumTrade. All rights reserved.</p>
        <p className="disclaimer">Trading involves risk. Past performance does not guarantee future results.</p>
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Features />
      <Algorithm />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
