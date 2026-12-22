import React from 'react';
import {
  Car as CarIcon,
  Globe2,
  BookOpen,
  ArrowLeftRight,
  User,
  Heart,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getSectionPath, isModifiedClick } from '../utils/router';

interface MobileBottomNavProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenComparison: () => void;
  onOpenAccountOrSaved: () => void;
  comparisonCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onScrollToSection,
  onOpenComparison,
  onOpenAccountOrSaved,
  comparisonCount,
}) => {
  const { user, isAuthenticated } = useAuth();
  const savedCount = user?.savedCarIds?.length || 0;

  return (
    <nav
      aria-label="Mobile primary navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-lg border-t border-neutral-800/90 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-14 max-w-lg mx-auto">
        <a
          href={getSectionPath('inventory')}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onScrollToSection('inventory');
          }}
          className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-neutral-300 hover:text-amber-400 active:text-amber-400 transition-colors"
        >
          <CarIcon className="w-4 h-4 text-amber-500" />
          <span className="text-[10px] font-medium whitespace-nowrap">Inventory</span>
        </a>

        <a
          href={getSectionPath('continents')}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onScrollToSection('continents');
          }}
          className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-neutral-300 hover:text-amber-400 active:text-amber-400 transition-colors"
        >
          <Globe2 className="w-4 h-4 text-blue-400" />
          <span className="text-[10px] font-medium whitespace-nowrap">Regions</span>
        </a>

        <a
          href={getSectionPath('blog')}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onScrollToSection('blog');
          }}
          className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-neutral-300 hover:text-amber-400 active:text-amber-400 transition-colors"
        >
          <BookOpen className="w-4 h-4 text-neutral-300" />
          <span className="text-[10px] font-medium whitespace-nowrap">Reviews</span>
        </a>

        <a
          href="/compare"
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onOpenComparison();
          }}
          className="relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-neutral-300 hover:text-amber-400 active:text-amber-400 transition-colors"
        >
          <div className="relative">
            <ArrowLeftRight className={`w-4 h-4 ${comparisonCount > 0 ? 'text-amber-400' : 'text-neutral-300'}`} />
            {comparisonCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-neutral-950 text-[9px] font-bold flex items-center justify-center">
                {comparisonCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium whitespace-nowrap">Compare</span>
        </a>

        <a
          href={isAuthenticated ? '/account/saved' : '/account'}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onOpenAccountOrSaved();
          }}
          className="relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-neutral-300 hover:text-amber-400 active:text-amber-400 transition-colors"
        >
          <div className="relative">
            {isAuthenticated ? (
              <Heart className={`w-4 h-4 ${savedCount > 0 ? 'text-rose-500 fill-rose-500' : 'text-neutral-300'}`} />
            ) : (
              <User className="w-4 h-4 text-neutral-300" />
            )}
            {savedCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium whitespace-nowrap">
            {isAuthenticated ? 'Saved' : 'Sign In'}
          </span>
        </a>
      </div>
    </nav>
  );
};
