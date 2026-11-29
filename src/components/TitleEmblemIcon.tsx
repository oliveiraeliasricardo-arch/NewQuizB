import {
  Crown,
  Feather,
  Flame,
  Leaf,
  Music,
  ScrollText,
  Shield,
  Star,
} from 'lucide-react';
import React from 'react';
import type { PlayerTitleId } from '../utils/playerTitles.ts';

interface TitleEmblemIconProps {
  titleId: PlayerTitleId;
  className?: string;
}

export const TitleEmblemIcon: React.FC<TitleEmblemIconProps> = ({
  titleId,
  className = 'w-5 h-5',
}) => {
  switch (titleId) {
    case 'peregrino':
      return <ScrollText className={`${className} text-[#E8B878]`} />;
    case 'discipulo':
      return <Feather className={`${className} text-[#E2E8F0]`} />;
    case 'levita':
      return <Music className={`${className} text-[#FBBF24]`} />;
    case 'profeta':
      return <Flame className={`${className} text-[#FB923C]`} />;
    case 'atalaia':
      return <Shield className={`${className} text-[#60A5FA]`} />;
    case 'rei':
      return <Crown className={`${className} text-[#FACC15]`} />;
    case 'ramo':
      return <Leaf className={`${className} text-[#4ADE80]`} />;
    case 'estrela':
      return <Star className={`${className} text-[#FDE047]`} />;
  }
};
