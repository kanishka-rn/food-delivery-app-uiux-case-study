import { ReactNode } from 'react';

interface MobileFrameProps {
  children: ReactNode;
  title?: string;
}

export function MobileFrame({ children, title }: MobileFrameProps) {
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      {title && (
        <h3 className="text-sm uppercase tracking-wider text-neutral-600">
          {title}
        </h3>
      )}
      <div className="w-[375px] h-[812px] bg-white border-8 border-neutral-900 rounded-[48px] shadow-2xl overflow-hidden relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-neutral-900 rounded-b-3xl z-10" />
        
        {/* Screen content */}
        <div className="w-full h-full overflow-y-auto bg-white pt-7">
          {children}
        </div>
      </div>
    </div>
  );
}
