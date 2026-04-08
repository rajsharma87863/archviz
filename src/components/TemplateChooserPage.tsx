import { useCallback, useRef, useState } from 'react';
import {
  BrainCircuit,
  Plus,
  ArrowRight,
  ArrowLeft,
  Tv,
  Camera,
  MessageCircle,
  Car,
  Music,
  Search,
  Gamepad2,
  Disc,
  CreditCard,
  Film,
  Globe,
  MessageSquare,
  Video,
  ShoppingCart,
  MapPin,
  Users,
  Blocks,
  Server,
  Zap,
  Layers,
  Box,
  Rocket,
  FileText
} from 'lucide-react';
import '../styles/template-chooser.css';
import { famousSystemTemplates } from '../data/templates/famousSystemTemplates';
import { starterTemplates } from '../data/templates/starterTemplates';
import { useArchStore } from '../store/useArchStore';
import { instantiateTemplate, loadTemplateWithAnimation } from '../utils/templateLoader';
import type { Template } from '../types';

/* ── Brand icons mapped to lucide icons ── */
const brandIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  instagram: Camera,
  netflix: Tv,
  whatsapp: MessageCircle,
  uber: Car,
  spotify: Music,
  'google-search': Search,
  steam: Gamepad2,
  discord: Disc,
  stripe: CreditCard,
  tiktok: Film,
};

/* ── Starter template icons ── */
const starterIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  'basic-web': Globe,
  'chat-app': MessageSquare,
  'video-streaming': Video,
  ecommerce: ShoppingCart,
  'food-delivery': MapPin,
  'social-media': Users,
  microservices: Blocks,
};

interface TemplateChooserPageProps {
  onLaunch: () => void;
  onBack: () => void;
}

export default function TemplateChooserPage({ onLaunch, onBack }: TemplateChooserPageProps) {
  const loadTemplate = useArchStore(s => s.loadTemplate);
  const clearCanvas = useArchStore(s => s.clearCanvas);
  const setNodes = useArchStore(s => s.setNodes);
  const setEdges = useArchStore(s => s.setEdges);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'famous' | 'starter'>('all');

  const handleTemplateSelect = useCallback(
    (template: Template) => {
      setLoadingId(template.id);
      cleanupRef.current?.();
      clearCanvas();
      setTimeout(() => {
        cleanupRef.current = loadTemplateWithAnimation(
          template,
          setNodes,
          setEdges,
          () => {
            const { nodes, edges } = instantiateTemplate(template);
            loadTemplate(nodes, edges);
            setLoadingId(null);
            onLaunch();
          }
        );
      }, 50);
    },
    [clearCanvas, setNodes, setEdges, loadTemplate, onLaunch]
  );

  const handleBlankCanvas = useCallback(() => {
    clearCanvas();
    onLaunch();
  }, [clearCanvas, onLaunch]);

  const filteredFamous = activeTab === 'starter' ? [] : famousSystemTemplates;
  const filteredStarter = activeTab === 'famous' ? [] : starterTemplates;

  return (
    <div className="tc-page">
      {/* ── Navbar ── */}
      <nav className="tc-nav">
        <div className="tc-nav-left">
          <button className="tc-back-btn" onClick={onBack} title="Back to home">
            <ArrowLeft size={18} />
          </button>
          <div className="tc-logo">
            <BrainCircuit size={20} className="logo-icon" />
            <span>ArchViz</span>
          </div>
        </div>
        <div className="tc-nav-center">
          <h2>New Architecture</h2>
        </div>
        <div className="tc-nav-right">
          <button className="tc-blank-btn" onClick={handleBlankCanvas}>
            <Plus size={16} strokeWidth={2.5} />
            Blank Canvas
          </button>
        </div>
      </nav>

      {/* ── Content ── */}
      <div className="tc-content">
        {/* ── Blank Canvas Card (First item) ── */}
        <section className="tc-blank-section">
          <button className="tc-blank-card" onClick={handleBlankCanvas}>
            <div className="tc-blank-card-inner">
              <Plus size={32} strokeWidth={1.5} />
            </div>
            <span className="tc-blank-label">Blank Canvas</span>
            <span className="tc-blank-sublabel">Start from scratch</span>
          </button>
          <div className="tc-intro-text">
            <FileText size={18} />
            <div>
              <h3>Choose a template to get started</h3>
              <p>Pick from famous system architectures or starter templates, or start with a blank canvas.</p>
            </div>
          </div>
        </section>

        {/* ── Filter Tabs ── */}
        <div className="tc-tabs">
          <button 
            className={`tc-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Templates
          </button>
          <button 
            className={`tc-tab ${activeTab === 'famous' ? 'active' : ''}`}
            onClick={() => setActiveTab('famous')}
          >
            <Server size={14} />
            Famous Systems
          </button>
          <button 
            className={`tc-tab ${activeTab === 'starter' ? 'active' : ''}`}
            onClick={() => setActiveTab('starter')}
          >
            <Rocket size={14} />
            Starter Templates
          </button>
        </div>

        {/* ── Famous Architectures ── */}
        {filteredFamous.length > 0 && (
          <section className="tc-section">
            <div className="tc-section-header">
              <div className="tc-section-label">
                <Server size={14} />
                Famous Architectures
              </div>
              <p className="tc-section-desc">Reverse-engineered architectures from tech giants and billion-user systems.</p>
            </div>
            <div className="tc-template-grid">
              {filteredFamous.map(template => {
                const Icon = brandIcons[template.id] || Box;
                return (
                  <button
                    key={template.id}
                    className="tc-template-card"
                    onClick={() => handleTemplateSelect(template)}
                    disabled={!!loadingId}
                    style={{
                      opacity: loadingId && loadingId !== template.id ? 0.35 : 1,
                    }}
                  >
                    <div className="tc-card-header">
                      <div className={`tc-card-icon ${template.id}`}>
                        <Icon size={22} strokeWidth={1.5} />
                      </div>
                      <ArrowRight size={14} className="tc-card-arrow" />
                    </div>
                    <h3 className="tc-card-name">{template.name}</h3>
                    <p className="tc-card-desc">{template.description}</p>
                    <div className="tc-card-meta">
                      <span>{template.nodeCount} components</span>
                      <span className="tc-card-dot">·</span>
                      <span>~${template.baselineCost}/mo</span>
                    </div>
                    <div className="tc-card-insight">
                      <Zap size={12} strokeWidth={2.5} />
                      <span>{template.keyInsight}</span>
                    </div>
                    {loadingId === template.id && (
                      <div className="tc-card-loading">
                        <div className="tc-spinner"></div>
                        <span>Loading...</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Starter Templates ── */}
        {filteredStarter.length > 0 && (
          <section className="tc-section">
            <div className="tc-section-header">
              <div className="tc-section-label">
                <Layers size={14} />
                Starter Templates
              </div>
              <p className="tc-section-desc">Skip the boilerplate and start building with proven architectural patterns.</p>
            </div>
            <div className="tc-starter-grid">
              {filteredStarter.map(template => {
                const Icon = starterIcons[template.id] || Box;
                return (
                  <button
                    key={template.id}
                    className="tc-starter-card"
                    onClick={() => handleTemplateSelect(template)}
                    disabled={!!loadingId}
                    style={{
                      opacity: loadingId && loadingId !== template.id ? 0.35 : 1,
                    }}
                  >
                    <div className={`tc-starter-icon`}>
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <div className="tc-starter-text">
                      <span className="tc-starter-name">{template.name}</span>
                      <span className="tc-starter-meta">
                        {template.nodeCount} nodes · ~${template.baselineCost}/mo
                      </span>
                    </div>
                    <ArrowRight size={14} className="tc-starter-arrow" />
                    {loadingId === template.id && (
                      <div className="tc-card-loading">
                        <div className="tc-spinner"></div>
                        <span>Loading...</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* ── Footer hint ── */}
      <div className="tc-footer">
        <p>Click any template to load it into the workspace. Each node includes real architectural reasoning.</p>
      </div>
    </div>
  );
}
