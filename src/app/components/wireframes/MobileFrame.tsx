import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
}

export default function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="inline-block">
      {/* Phone Frame */}
      <div className="border-8 border-gray-800 rounded-[2.5rem] bg-gray-800 shadow-2xl">
        {/* Notch */}
        <div className="h-6 bg-gray-800 rounded-t-[1.75rem] flex justify-center">
          <div className="w-32 h-5 bg-gray-900 rounded-b-2xl"></div>
        </div>
        
        {/* Screen */}
        <div className="w-[375px] h-[750px] bg-white overflow-hidden">
          {children}
        </div>
        
        {/* Bottom bezel */}
        <div className="h-2 bg-gray-800 rounded-b-[1.75rem]"></div>
      </div>
    </div>
  );
}
