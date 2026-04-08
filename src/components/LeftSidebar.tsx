import { useState, useCallback } from 'react';
import { getAllCategories, getComponentsByCategory, getCategoryLabel } from '../data/componentLibrary';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import * as Icons from 'lucide-react';

function getIcon(name: string): React.ComponentType<{ size?: number; className?: string }> {
  const icon = (Icons as Record<string, unknown>)[name];
  if (typeof icon === 'function' || (typeof icon === 'object' && icon !== null)) {
    return icon as React.ComponentType<{ size?: number; className?: string }>;
  }
  return Icons.Box;
}

export default function LeftSidebar() {
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  
  const categories = getAllCategories();
  
  const onDragStart = useCallback((event: React.DragEvent, componentType: string) => {
    event.dataTransfer.setData('application/archviz-component', componentType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);
  
  const toggleCategory = (cat: string) => {
    setCollapsed(prev => ({ ...prev, [cat]: !prev[cat] }));
  };
  
  return (
    <div className="left-sidebar">
      <div className="sidebar-search">
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-disabled)' }} />
          <input
            type="text"
            placeholder="Search components..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 32 }}
          />
        </div>
      </div>
      
      {categories.map(cat => {
        const components = getComponentsByCategory(cat).filter(c => 
          search === '' || c.label.toLowerCase().includes(search.toLowerCase()) || c.type.toLowerCase().includes(search.toLowerCase())
        );
        
        if (components.length === 0) return null;
        
        const isCollapsed = collapsed[cat];
        
        return (
          <div key={cat} className="sidebar-category">
            <div className="sidebar-category-header" onClick={() => toggleCategory(cat)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                <span className={`sidebar-category-dot ${cat}`} />
                <span className="sidebar-category-title">{getCategoryLabel(cat)}</span>
              </div>
              <span className="sidebar-category-count">{components.length}</span>
            </div>
            
            {!isCollapsed && (
              <div className="sidebar-items" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {components.map(comp => {
                  const IconComp = getIcon(comp.icon);
                  return (
                    <div
                      key={comp.type}
                      className="sidebar-item"
                      data-category={cat}
                      draggable
                      onDragStart={e => onDragStart(e, comp.type)}
                      title={comp.description}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-base)',
                        border: '1px solid transparent',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.02)'
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ 
                          width: '28px', height: '28px', borderRadius: '6px', 
                          background: 'var(--bg-surface)', display: 'flex', 
                          alignItems: 'center', justifyContent: 'center',
                          border: '1px solid var(--border-subtle)'
                        }}>
                          <IconComp size={14} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-primary)' }}>
                            {comp.label}
                          </span>
                          <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                            {comp.baseLatency}ms base latency
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
