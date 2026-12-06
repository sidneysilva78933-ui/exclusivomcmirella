import { useState } from 'react';
import { ASSETS } from '../data/chatFlow';

interface AvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
};

export function Avatar({ size = 'md', className = '' }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative shrink-0 rounded-full overflow-hidden bg-[#D9FDD3] border border-black/10 flex items-center justify-center select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {!failed ? (
        <img
          src={ASSETS.mirellaAvatar}
          alt="Foto de perfil de MC Mirella"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <span className="font-bold text-[#008069] tracking-tight" aria-hidden="true">
          MM
        </span>
      )}
    </div>
  );
}
