import React from 'react';

export const SpatialBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden bg-black select-none" aria-hidden="true">
      {/* Subtle Spatial Mesh Glows */}
      <div 
        className="absolute -top-[10%] left-[20%] w-[550px] h-[550px] rounded-full bg-[#9333ea]/15 blur-[140px] animate-pulse"
        style={{ animationDuration: '8s' }}
      />
      <div 
        className="absolute top-[40%] -right-[10%] w-[480px] h-[480px] rounded-full bg-[#3b82f6]/10 blur-[150px]"
      />
      <div 
        className="absolute bottom-[10%] left-[5%] w-[420px] h-[420px] rounded-full bg-[#a855f7]/10 blur-[130px]"
      />

      {/* Subtle Spatial Radial Vignette */}
      <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/40 to-black/90" />

      {/* Hairline Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" 
      />
    </div>
  );
};
