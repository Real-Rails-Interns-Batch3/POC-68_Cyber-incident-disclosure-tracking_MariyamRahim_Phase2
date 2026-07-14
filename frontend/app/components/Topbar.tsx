// frontend/app/components/Topbar.tsx
'use client';

import { Shield, AlertTriangle, Download, TrendingUp, Info, X, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useState } from 'react';

interface TopbarProps {
  totalIncidents: number;
  criticalIncidents: number;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export function Topbar({ totalIncidents, criticalIncidents, onToggleSidebar, isSidebarOpen }: TopbarProps) {
  const [showMetadata, setShowMetadata] = useState(false);
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  
  return (
    <>
      <header className="h-14 glass-panel border-b border-cyber-border flex items-center px-5 gap-4 shrink-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
          <span className="text-cyber-tx2 text-xs tracking-wider font-mono">
            / FINANCIAL RAIL INTELLIGENCE
          </span>
        </div>
        
        <div className="w-px h-5 bg-cyber-border" />
        
        <Shield className="w-4 h-4 text-cyber-cyan" />
        <span className="text-cyber-tx2 text-xs font-mono">
          InfoCreon Internship - CYBER INCIDENT DISCLOSURE TRACKER
        </span>
        
        <div className="ml-auto flex items-center gap-3">
          {/* Toggle Sidebar Button - Always visible */}
          <button
            onClick={onToggleSidebar}
            className="p-1.5 hover:bg-cyber-border rounded-lg transition flex items-center gap-1.5"
            aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {isSidebarOpen ? (
              <>
                <PanelLeftClose className="w-4 h-4 text-cyber-cyan transition" />
                <span className="text-[10px] font-mono text-cyber-cyan hidden lg:inline">CLOSE</span>
              </>
            ) : (
              <>
                <PanelLeftOpen className="w-4 h-4 text-cyber-tx3 hover:text-cyber-cyan transition" />
                <span className="text-[10px] font-mono text-cyber-tx3 hidden lg:inline">INTELLIGENCE</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3 h-3 text-cyber-red" />
            <span className="font-mono text-[11px] text-cyber-red">
              {criticalIncidents} CRITICAL
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <TrendingUp className="w-3 h-3 text-cyber-cyan" />
            <span className="font-mono text-[11px] text-cyber-cyan">
              {totalIncidents.toLocaleString()} INCIDENTS
            </span>
          </div>
          
          <a
            href={`${API_BASE}/api/export/csv`}
            target="_blank"
            className="flex items-center gap-1.5 font-mono text-[10px] border border-cyber-border text-cyber-tx2 px-2.5 py-1 rounded-sm hover:border-cyber-cyan hover:text-cyber-cyan transition"
          >
            <Download className="w-3 h-3" />
            EXPORT CSV
          </a>

          <button
            onClick={() => setShowMetadata(true)}
            className="p-1.5 hover:bg-cyber-border rounded-lg transition group"
            aria-label="Show metadata"
          >
            <Info className="w-4 h-4 text-cyber-tx3 group-hover:text-cyber-cyan transition" />
          </button>
        </div>
      </header>

      {/* Metadata Modal */}
      {showMetadata && (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="glass-panel rounded-xl p-8 max-w-md w-full animate-slide-in">
            <div className="flex items-start justify-between mb-6">
              <h3 className="text-lg font-semibold text-cyber-cyan">System Metadata</h3>
              <button
                onClick={() => setShowMetadata(false)}
                className="p-1 hover:bg-cyber-border rounded-lg transition"
              >
                <X className="w-5 h-5 text-cyber-tx2" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="border-b border-cyber-border pb-3">
                <p className="text-xs text-cyber-tx3 uppercase tracking-wider font-mono">Developer</p>
                <p className="text-sm text-cyber-tx font-medium mt-1">Mariyam Rahim</p>
              </div>
              
              <div className="border-b border-cyber-border pb-3">
                <p className="text-xs text-cyber-tx3 uppercase tracking-wider font-mono">Batch</p>
                <p className="text-sm text-cyber-tx font-medium mt-1">Batch 3</p>
              </div>
              
              <div className="border-b border-cyber-border pb-3">
                <p className="text-xs text-cyber-tx3 uppercase tracking-wider font-mono">Stack</p>
                <p className="text-sm text-cyber-tx font-medium mt-1">
                  Next.js 14 / FastAPI / TypeScript / Tailwind CSS / Recharts
                </p>
              </div>
              
              <div>
                <p className="text-xs text-cyber-tx3 uppercase tracking-wider font-mono">Rail</p>
                <p className="text-sm text-cyber-tx font-medium mt-1">Financial Intelligence</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowMetadata(false)}
              className="w-full mt-6 py-2.5 bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30 rounded-lg hover:bg-cyber-cyan/20 transition font-mono text-sm"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  );
}