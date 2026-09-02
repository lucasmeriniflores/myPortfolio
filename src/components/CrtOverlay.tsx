import React from 'react';

interface CrtOverlayProps {
  enabled: boolean;
}

export const CrtOverlay: React.FC<CrtOverlayProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* CRT Scanline bars */}
      <div className="absolute inset-0 crt-overlay opacity-80" />
      {/* Vignette edge shadows */}
      <div className="absolute inset-0 crt-vignette opacity-70" />
      {/* Subtle screen curvature border illusion */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  );
};
