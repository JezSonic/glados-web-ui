import React from "react";

export const AsciiBar = ({ char = "-", corner = "+", title }: { char?: string, corner?: string, title?: string }) => (
  <div className="flex overflow-hidden whitespace-nowrap text-aperture-gray select-none h-3 items-center leading-none w-full">
    <span className="px-0.5">{corner}</span>
    {title ? (
      <>
        <span className="tracking-tighter">{char.repeat(3)}</span>
        <span className="px-2 text-[9px] font-bold text-aperture-orange/80 tracking-widest uppercase">{title}</span>
        <span className="flex-1 tracking-tighter">{char.repeat(300)}</span>
      </>
    ) : (
      <span className="flex-1 tracking-tighter">{char.repeat(300)}</span>
    )}
    <span className="px-0.5">{corner}</span>
  </div>
);

export const AsciiSide = () => (
  <div className="w-4 flex flex-col items-center text-aperture-gray select-none h-full overflow-hidden leading-none pt-1">
    {Array.from({ length: 100 }).map((_, i) => (
      <div key={i} className="h-4 flex items-center">|</div>
    ))}
  </div>
);
