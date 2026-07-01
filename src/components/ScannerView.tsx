import { useState, useEffect } from 'react';
import { Card } from '../types';
import { ALL_MARKETPLACE_CARDS } from '../data';
import { ShieldCheck, RefreshCw, X, Circle, CheckCircle } from 'lucide-react';

interface ScannerViewProps {
  onClose: () => void;
  onConfirmScan: (scannedCard: Card) => void;
}

export default function ScannerView({ onClose, onConfirmScan }: ScannerViewProps) {
  const [isScanning, setIsScanning] = useState(true);
  const [scanProgress, setScanProgress] = useState(0);
  const [metrics, setMetrics] = useState({
    surface: 0,
    corners: 0,
    edges: 0,
    centering: 0,
    authenticity: 0,
  });

  // Default scanned card: Blue-Eyes White Dragon
  const scannedCard = ALL_MARKETPLACE_CARDS.find(c => c.id === 'blue-eyes-white-dragon') || ALL_MARKETPLACE_CARDS[5];

  const targetMetrics = {
    surface: 98.2,
    corners: 100,
    edges: 95.8,
    centering: 99.1,
    authenticity: 99.8,
  };

  // Run the scanning simulation
  useEffect(() => {
    if (!isScanning) return;

    setScanProgress(0);
    setMetrics({
      surface: 0,
      corners: 0,
      edges: 0,
      centering: 0,
      authenticity: 0,
    });

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          // Set exact final verified numbers
          setMetrics(targetMetrics);
          return 100;
        }

        const nextProgress = prev + 4;
        
        // Progressively fill metrics during the scan
        setMetrics({
          surface: Math.min(targetMetrics.surface, Math.floor((nextProgress / 100) * targetMetrics.surface)),
          corners: Math.min(targetMetrics.corners, Math.floor((nextProgress / 100) * targetMetrics.corners)),
          edges: Math.min(targetMetrics.edges, Math.floor((nextProgress / 100) * targetMetrics.edges)),
          centering: Math.min(targetMetrics.centering, Math.floor((nextProgress / 100) * targetMetrics.centering)),
          authenticity: Math.min(targetMetrics.authenticity, Math.floor((nextProgress / 100) * targetMetrics.authenticity)),
        });

        return nextProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isScanning]);

  const handleRecalibrate = () => {
    setIsScanning(true);
  };

  const handleConfirm = () => {
    if (isScanning) return;
    onConfirmScan(scannedCard);
  };

  return (
    <div className="space-y-md pb-24 animate-fadeIn">
      {/* Top action header */}
      <div className="flex justify-between items-center -mt-2">
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-surface-container-high transition-colors text-primary"
        >
          <X className="w-5 h-5" />
        </button>
        <span className="font-headline font-bold text-xs tracking-wider uppercase text-outline">
          Neural Scanner v2.4
        </span>
        <div className="w-8" />
      </div>

      {/* Status Header */}
      <div className="text-center space-y-2 mt-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/20 text-secondary border border-secondary/30 select-none">
          <span className="relative flex h-2 w-2">
            {isScanning && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            )}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isScanning ? 'bg-secondary' : 'bg-tertiary animate-pulse'}`}></span>
          </span>
          <span className="font-headline font-bold text-[10px] tracking-wider uppercase">
            {isScanning ? `Processing Scan (${scanProgress}%)` : 'Scan Complete'}
          </span>
        </div>
        <h2 className="font-headline text-headline-xl text-on-surface">
          {isScanning ? 'Analyzing Asset' : 'Verification Success'}
        </h2>
        <p className="font-sans text-xs text-outline leading-relaxed max-w-[85%] mx-auto">
          {isScanning 
            ? 'Neural network verification in progress, mapping hologram refraction...' 
            : 'Asset authenticated successfully. Double-layer security signature verified.'}
        </p>
      </div>

      {/* Main Card Scanner Frame */}
      <div className="relative w-full aspect-[2.5/3.5] max-w-sm mx-auto rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-high shadow-2xl group">
        
        {/* Holographic Glowing Border Indicator */}
        <div className={`absolute inset-0 z-10 pointer-events-none border-2 transition-colors duration-500 ${isScanning ? 'border-secondary/40' : 'border-tertiary/40 holo-glow'}`} />

        {/* The Card Image under inspection */}
        <div className="absolute inset-0 z-0">
          <img
            src={scannedCard.image}
            alt={scannedCard.title}
            className={`w-full h-full object-cover transition-all duration-700 ${isScanning ? 'brightness-[0.4] saturate-[0.3]' : 'brightness-100 saturate-100'}`}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Scanning Overlays */}
        {isScanning && (
          <div className="absolute inset-0 z-10 pointer-events-none">
            {/* Swiping laser bar */}
            <div className="scan-line"></div>

            {/* Matrix overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
              <svg className="stroke-secondary" fill="none" height="100%" strokeWidth="0.5" width="100%">
                <pattern id="scanGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#scanGrid)" />
              </svg>
            </div>
          </div>
        )}

        {/* Target Corners overlays */}
        <div className="absolute inset-4 z-10 pointer-events-none">
          <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 transition-colors duration-500 ${isScanning ? 'border-secondary/60' : 'border-tertiary/60'}`} />
          <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 transition-colors duration-500 ${isScanning ? 'border-secondary/60' : 'border-tertiary/60'}`} />
          <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 transition-colors duration-500 ${isScanning ? 'border-secondary/60' : 'border-tertiary/60'}`} />
          <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 transition-colors duration-500 ${isScanning ? 'border-secondary/60' : 'border-tertiary/60'}`} />
        </div>

        {/* Dynamic score card overlay (top right) */}
        {!isScanning && (
          <div className="absolute top-6 right-6 z-20 animate-scaleUp">
            <div className="bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant px-4 py-2 rounded-lg text-center shadow-lg">
              <div className="font-sans font-bold text-[8px] text-outline uppercase tracking-widest mb-0.5">Authenticity</div>
              <div className="font-headline font-bold text-sm text-tertiary">{metrics.authenticity}%</div>
            </div>
          </div>
        )}
      </div>

      {/* AI Analysis Breakdown (Grid style metrics) */}
      <div className="grid grid-cols-2 gap-gutter">
        {/* Surface */}
        <div className="glass-panel p-4 rounded-xl border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Circle className={`w-3.5 h-3.5 fill-none ${isScanning ? 'text-secondary' : 'text-tertiary'}`} strokeWidth={3} />
            <span className="font-sans font-bold text-xs text-on-surface">Surface</span>
          </div>
          <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden mb-1.5">
            <div 
              className={`h-full transition-all duration-300 ${isScanning ? 'bg-secondary' : 'bg-tertiary'}`} 
              style={{ width: `${metrics.surface}%` }}
            ></div>
          </div>
          <div className="flex justify-between font-sans text-[10px] font-bold">
            <span className="text-outline">Analysis</span>
            <span className={isScanning ? 'text-secondary' : 'text-tertiary'}>{metrics.surface}%</span>
          </div>
        </div>

        {/* Corners */}
        <div className="glass-panel p-4 rounded-xl border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Circle className={`w-3.5 h-3.5 fill-none ${isScanning ? 'text-secondary' : 'text-tertiary'}`} strokeWidth={3} />
            <span className="font-sans font-bold text-xs text-on-surface">Corners</span>
          </div>
          <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden mb-1.5">
            <div 
              className={`h-full transition-all duration-300 ${isScanning ? 'bg-secondary' : 'bg-tertiary'}`} 
              style={{ width: `${metrics.corners}%` }}
            ></div>
          </div>
          <div className="flex justify-between font-sans text-[10px] font-bold">
            <span className="text-outline">Integrity</span>
            <span className={isScanning ? 'text-secondary' : 'text-tertiary'}>{metrics.corners}%</span>
          </div>
        </div>

        {/* Edges */}
        <div className="glass-panel p-4 rounded-xl border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Circle className={`w-3.5 h-3.5 fill-none ${isScanning ? 'text-secondary' : 'text-tertiary'}`} strokeWidth={3} />
            <span className="font-sans font-bold text-xs text-on-surface">Edges</span>
          </div>
          <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden mb-1.5">
            <div 
              className={`h-full transition-all duration-300 ${isScanning ? 'bg-secondary' : 'bg-tertiary'}`} 
              style={{ width: `${metrics.edges}%` }}
            ></div>
          </div>
          <div className="flex justify-between font-sans text-[10px] font-bold">
            <span className="text-outline">Detection</span>
            <span className={isScanning ? 'text-secondary' : 'text-tertiary'}>{metrics.edges}%</span>
          </div>
        </div>

        {/* Centering */}
        <div className="glass-panel p-4 rounded-xl border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Circle className={`w-3.5 h-3.5 fill-none ${isScanning ? 'text-secondary' : 'text-tertiary'}`} strokeWidth={3} />
            <span className="font-sans font-bold text-xs text-on-surface">Centering</span>
          </div>
          <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden mb-1.5">
            <div 
              className={`h-full transition-all duration-300 ${isScanning ? 'bg-secondary' : 'bg-tertiary'}`} 
              style={{ width: `${metrics.centering}%` }}
            ></div>
          </div>
          <div className="flex justify-between font-sans text-[10px] font-bold">
            <span className="text-outline">Verification</span>
            <span className={isScanning ? 'text-secondary' : 'text-tertiary'}>{metrics.centering}%</span>
          </div>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="flex flex-col gap-4">
        <button
          onClick={handleConfirm}
          disabled={isScanning}
          className={`w-full py-4 rounded-xl font-headline font-bold text-sm tracking-wide shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer ${
            isScanning
              ? 'bg-outline-variant/30 text-outline-variant cursor-not-allowed'
              : 'bg-primary text-on-primary hover:brightness-105'
          }`}
        >
          <ShieldCheck className="w-5 h-5" />
          Confirm &amp; Vault Asset
        </button>

        <button
          onClick={handleRecalibrate}
          className="w-full bg-transparent border border-outline-variant/30 text-on-surface hover:bg-surface-variant/25 transition-colors font-sans font-semibold py-4 rounded-xl cursor-pointer"
        >
          <span className="flex items-center justify-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            Recalibrate Scanner
          </span>
        </button>
      </div>
    </div>
  );
}
