import { useCallback } from 'react';
import {
  BrainCircuit,
  ArrowRight,
  Activity,
  DollarSign,
  Fingerprint,
  RefreshCcw,
  Sparkles,
  Shield,
  Cpu,
  GitBranch,
  BarChart3,
  Network,
  CheckCircle2,
  Rocket,
  Puzzle,
  Eye,
  Workflow,
  CloudCog,
  ChevronRight
} from 'lucide-react';
import '../styles/landing.css';

interface LandingPageProps {
  onLaunch: () => void;
  onStartDesigning: () => void;
}

export default function LandingPage({ onLaunch, onStartDesigning }: LandingPageProps) {

  const handleStartDesigning = useCallback(() => {
    onStartDesigning();
  }, [onStartDesigning]);

  return (
    <div className="landing-container">
      {/* ── Background Orbs ── */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* ── Grid Pattern Background ── */}
      <div className="grid-pattern"></div>

      {/* ── Navbar ── */}
      <nav className="landing-nav">
        <div className="landing-logo">
          <BrainCircuit size={22} className="logo-icon" />
          <span>ArchViz</span>
        </div>
        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How it Works</a>
          <a href="#use-cases" className="nav-link">Use Cases</a>
        </div>
        <div className="nav-right">
          <button className="nav-cta" onClick={onLaunch}>
            Workspace
            <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* ── Main ── */}
      <main className="landing-main">
        {/* ── Hero Section ── */}
        <div className="hero-section">
          <div className="hero-badge">
            <span className="pulse-dot"></span> Next-gen architecture design
          </div>
          <h1>
            Architect the future of <br/>
            <span className="clean-text">cloud systems</span>
          </h1>
          <p className="hero-subtitle">
            The professional canvas to design, simulate, and optimize complex distributed systems.
            Build faster, estimate costs instantly, and validate architecture before writing code.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={handleStartDesigning}>
              <Sparkles size={18} strokeWidth={2.5} />
              Start Designing
              <ArrowRight size={16} />
            </button>
          </div>
          <p className="hero-hint">
            Choose from templates or start from scratch — your choice
          </p>
        </div>

        {/* ── Stats Bar ── */}
        <section className="stats-bar section" style={{ animationDelay: '0.08s' }}>
          <div className="stat-item">
            <span className="stat-number">17+</span>
            <span className="stat-label">Architecture Templates</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Cloud Components</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Local & Private</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">$0</span>
            <span className="stat-label">Free Forever</span>
          </div>
        </section>

        {/* ── Features Showcase ── */}
        <section id="features" className="features-showcase section" style={{ animationDelay: '0.1s' }}>
          <div className="section-header" style={{ gridColumn: '1 / -1', marginBottom: '16px' }}>
            <div className="section-label">
              <Cpu size={14} />
              Core Features
            </div>
            <p className="section-desc">Everything you need to design, validate, and optimize distributed systems.</p>
          </div>
          <div className="feature-card glow-card">
            <div className="f-icon f-neutral"><Activity size={24} /></div>
            <h3>Live Simulation</h3>
            <p>Simulate concurrent traffic spikes and visually identify architectural bottlenecks in real-time.</p>
          </div>
          <div className="feature-card glow-card">
            <div className="f-icon f-neutral"><DollarSign size={24} /></div>
            <h3>Cost Estimation</h3>
            <p>Calculate realistic cloud usage costs per month based on payload and traffic metrics.</p>
          </div>
          <div className="feature-card glow-card">
            <div className="f-icon f-neutral"><RefreshCcw size={24} /></div>
            <h3>Rule Validation</h3>
            <p>Intelligent rules engine blocks incompatible service connections before deployment.</p>
          </div>
          <div className="feature-card glow-card">
            <div className="f-icon f-neutral"><Fingerprint size={24} /></div>
            <h3>Local First</h3>
            <p>Your designs stay on your device. Secure, local-first storage with zero tracking.</p>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="how-it-works section" style={{ animationDelay: '0.15s' }}>
          <div className="section-header">
            <div className="section-label">
              <Workflow size={14} />
              How It Works
            </div>
            <p className="section-desc">From idea to production-ready architecture in three simple steps.</p>
          </div>
          <div className="steps-grid">
            <div className="step-card glow-card">
              <div className="step-number">01</div>
              <div className="step-icon-wrap">
                <Puzzle size={28} />
              </div>
              <h3>Drag & Drop Components</h3>
              <p>Pick from databases, load balancers, CDNs, message queues, and 50+ cloud components. Drop them onto an infinite canvas.</p>
            </div>
            <div className="step-connector">
              <ChevronRight size={20} />
            </div>
            <div className="step-card glow-card">
              <div className="step-number">02</div>
              <div className="step-icon-wrap">
                <GitBranch size={28} />
              </div>
              <h3>Connect & Configure</h3>
              <p>Draw connections between services. Configure protocols, latency, throughput, and failover settings for each link.</p>
            </div>
            <div className="step-connector">
              <ChevronRight size={20} />
            </div>
            <div className="step-card glow-card">
              <div className="step-number">03</div>
              <div className="step-icon-wrap">
                <BarChart3 size={28} />
              </div>
              <h3>Simulate & Optimize</h3>
              <p>Run live traffic simulations. Watch bottlenecks appear. Get cost estimates and AI-driven optimization recommendations.</p>
            </div>
          </div>
        </section>

        {/* ── Capabilities Deep Dive ── */}
        <section className="capabilities section" style={{ animationDelay: '0.18s' }}>
          <div className="section-header">
            <div className="section-label">
              <CloudCog size={14} />
              Built for Professionals
            </div>
            <p className="section-desc">Deep capabilities that go beyond simple diagramming.</p>
          </div>
          <div className="capabilities-grid">
            <div className="capability-item">
              <div className="cap-icon"><Eye size={18} /></div>
              <div className="cap-content">
                <h4>Real-time Health Monitoring</h4>
                <p>Every node shows live health status during simulation — green, yellow, or red based on load capacity.</p>
              </div>
            </div>
            <div className="capability-item">
              <div className="cap-icon"><Shield size={18} /></div>
              <div className="cap-content">
                <h4>Architectural Rule Engine</h4>
                <p>Automatically validates connections. Prevents anti-patterns like connecting a CDN directly to a database.</p>
              </div>
            </div>
            <div className="capability-item">
              <div className="cap-icon"><Network size={18} /></div>
              <div className="cap-content">
                <h4>Famous System Templates</h4>
                <p>Learn from Netflix, Instagram, Uber, Spotify, and more. Each template is reverse-engineered with real architecture insights.</p>
              </div>
            </div>
            <div className="capability-item">
              <div className="cap-icon"><Rocket size={18} /></div>
              <div className="cap-content">
                <h4>Export & Share</h4>
                <p>Export your architecture as high-resolution PNG or structured JSON. Share with your team or include in documentation.</p>
              </div>
            </div>
            <div className="capability-item">
              <div className="cap-icon"><GitBranch size={18} /></div>
              <div className="cap-content">
                <h4>Version History</h4>
                <p>Track every change with built-in version history. Compare snapshots and restore any previous state instantly.</p>
              </div>
            </div>
            <div className="capability-item">
              <div className="cap-icon"><BarChart3 size={18} /></div>
              <div className="cap-content">
                <h4>Cost Breakdown Dashboard</h4>
                <p>See per-component and total estimated monthly cloud costs. Optimize your architecture for budget constraints.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Use Cases ── */}
        <section id="use-cases" className="use-cases section" style={{ animationDelay: '0.2s' }}>
          <div className="section-header">
            <div className="section-label">
              <Sparkles size={14} />
              Use Cases
            </div>
            <p className="section-desc">Who is ArchViz for?</p>
          </div>
          <div className="use-cases-grid">
            <div className="use-case-card glow-card">
              <h3>System Design Interviews</h3>
              <p>Practice designing systems like Netflix, Uber, or WhatsApp with real templates. Understand trade-offs before your interview.</p>
              <div className="use-case-tags">
                <span className="uc-tag">Interview Prep</span>
                <span className="uc-tag">Learning</span>
              </div>
            </div>
            <div className="use-case-card glow-card">
              <h3>Architecture Reviews</h3>
              <p>Present your architecture visually in team reviews. Simulate traffic to prove your design handles expected load.</p>
              <div className="use-case-tags">
                <span className="uc-tag">Team Collaboration</span>
                <span className="uc-tag">Validation</span>
              </div>
            </div>
            <div className="use-case-card glow-card">
              <h3>Startup Tech Planning</h3>
              <p>Estimate cloud costs before writing code. Choose the right components and avoid expensive redesigns later.</p>
              <div className="use-case-tags">
                <span className="uc-tag">Cost Planning</span>
                <span className="uc-tag">MVP Design</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Trusted By / Social Proof ── */}
        <section className="trusted-section section" style={{ animationDelay: '0.22s' }}>
          <div className="trusted-content">
            <div className="trusted-checks">
              <div className="trusted-check">
                <CheckCircle2 size={18} />
                <span>No sign-up required</span>
              </div>
              <div className="trusted-check">
                <CheckCircle2 size={18} />
                <span>Works entirely offline</span>
              </div>
              <div className="trusted-check">
                <CheckCircle2 size={18} />
                <span>Zero data collection</span>
              </div>
              <div className="trusted-check">
                <CheckCircle2 size={18} />
                <span>Open-source friendly</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="final-cta section" style={{ animationDelay: '0.25s', paddingBottom: '40px' }}>
          <h2>Ready to architect something amazing?</h2>
          <p>Start with a template from Netflix, Uber, Spotify, or build from scratch.</p>
          <button className="primary-btn" onClick={handleStartDesigning}>
            <Sparkles size={18} strokeWidth={2.5} />
            Start Designing Now
            <ArrowRight size={16} />
          </button>
        </section>
      </main>
      
      {/* ── Footer ── */}
      <footer className="landing-footer">
        <p>ArchViz System Simulator</p>
        <p className="footer-mute">Built for elite developers · Entirely local · Free forever</p>
      </footer>
    </div>
  );
}
