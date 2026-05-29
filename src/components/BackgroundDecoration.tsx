import React from "react";

export const BackgroundDecoration = () => {
  return (
    <>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] border-[20px] border-white rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] border-[15px] border-white rounded-full flex items-center justify-center">
           <div className="w-[80%] h-[2px] bg-white rotate-45"></div>
           <div className="w-[80%] h-[2px] bg-white -rotate-45"></div>
        </div>
      </div>

      <div className="scanline pointer-events-none"></div>

      {/* Side labels */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-20 opacity-20 hidden xl:flex select-none">
        <div className="rotate-90 origin-left text-xs tracking-[1em] uppercase whitespace-nowrap">Testing in progress</div>
        <div className="rotate-90 origin-left text-xs tracking-[1em] uppercase whitespace-nowrap text-aperture-orange">Aperture Labs</div>
      </div>
      
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-20 opacity-20 hidden xl:flex select-none">
        <div className="-rotate-90 origin-right text-xs tracking-[1em] uppercase whitespace-nowrap">Property of Aperture</div>
        <div className="-rotate-90 origin-right text-xs tracking-[1em] uppercase whitespace-nowrap">Enrichment Center</div>
      </div>
    </>
  );
};
