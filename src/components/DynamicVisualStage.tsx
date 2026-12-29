import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SpotlightSurface } from './MotionPrimitives';

export type VisualAccent = 'cyan' | 'emerald' | 'indigo' | 'gold';

export interface DynamicVisualScene {
  id: string;
  image: string;
  imageAlt: string;
  badge: string;
  headline: string;
  caption: string;
  tags?: string[];
  accent?: VisualAccent;
  imagePosition?: string;
}

interface DynamicVisualStageProps {
  scenes: DynamicVisualScene[];
  activeId?: string;
  onSelectScene?: (id: string) => void;
  autoAdvanceMs?: number;
  pauseAutoCycle?: boolean;
  variant?: 'hero' | 'panel' | 'compact';
  className?: string;
  showControls?: boolean;
}

const ACCENT_MAP: Record<
  VisualAccent,
  {
    border: string;
    spot: string;
    dot: string;
    pillText: string;
    pillBg: string;
    progress: string;
  }
> = {
  cyan: {
    border: 'rgba(74, 230, 216, 0.36)',
    spot: 'rgba(54, 250, 230, 0.18)',
    dot: 'bg-[#36FAE6] shadow-[0_0_10px_#36FAE6] light:bg-[#06948A] light:shadow-none',
    pillText: 'text-[#98F6EE] light:text-[#046C64]',
    pillBg:
      'bg-[#042A37]/82 border-[#4AE6D8]/35 light:bg-white/92 light:border-[#06948A]/28',
    progress: 'from-[#36FAE6] to-[#16C47C] light:from-[#06948A] light:to-[#10B981]',
  },
  emerald: {
    border: 'rgba(22, 196, 124, 0.42)',
    spot: 'rgba(22, 196, 124, 0.2)',
    dot: 'bg-[#4DF2A9] shadow-[0_0_10px_#4DF2A9] light:bg-[#059669] light:shadow-none',
    pillText: 'text-[#84F7C5] light:text-[#057A4B]',
    pillBg:
      'bg-[#042C29]/82 border-[#16C47C]/40 light:bg-white/92 light:border-[#10B981]/32',
    progress: 'from-[#16C47C] to-[#36FAE6] light:from-[#059669] light:to-[#0D9488]',
  },
  indigo: {
    border: 'rgba(124, 120, 245, 0.45)',
    spot: 'rgba(130, 120, 255, 0.2)',
    dot: 'bg-[#9B94FF] shadow-[0_0_10px_#9B94FF] light:bg-[#4F46E5] light:shadow-none',
    pillText: 'text-[#C8C3FF] light:text-[#4338CA]',
    pillBg:
      'bg-[#0E173A]/82 border-[#8B86FA]/40 light:bg-white/92 light:border-[#4F46E5]/30',
    progress: 'from-[#8B86FA] to-[#36FAE6] light:from-[#4F46E5] light:to-[#06948A]',
  },
  gold: {
    border: 'rgba(248, 212, 119, 0.45)',
    spot: 'rgba(248, 212, 119, 0.18)',
    dot: 'bg-[#F8D477] shadow-[0_0_10px_#F8D477] light:bg-[#D97706] light:shadow-none',
    pillText: 'text-[#FCE6A6] light:text-[#92400E]',
    pillBg:
      'bg-[#281F11]/82 border-[#F8D477]/40 light:bg-white/92 light:border-[#D97706]/30',
    progress: 'from-[#F8D477] to-[#16C47C] light:from-[#D97706] light:to-[#059669]',
  },
};

const VARIANT_HEIGHT: Record<'hero' | 'panel' | 'compact', string> = {
  hero: 'h-[290px] sm:h-[330px] lg:h-[350px]',
  panel: 'h-[320px] sm:h-[370px] lg:h-[400px]',
  compact: 'h-[195px] sm:h-[210px]',
};

export const DynamicVisualStage: React.FC<DynamicVisualStageProps> = ({
  scenes,
  activeId,
  onSelectScene,
  autoAdvanceMs = 4600,
  pauseAutoCycle = false,
  variant = 'panel',
  className = '',
  showControls = true,
}) => {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const controlledIndex = useMemo(() => {
    if (!activeId) return -1;
    return scenes.findIndex((scene) => scene.id === activeId);
  }, [activeId, scenes]);

  const currentIndex =
    controlledIndex >= 0
      ? controlledIndex
      : Math.min(internalIndex, Math.max(0, scenes.length - 1));

  useEffect(() => {
    if (controlledIndex >= 0) {
      setInternalIndex(controlledIndex);
    }
  }, [controlledIndex]);

  const shouldAutoAdvance =
    scenes.length > 1 &&
    autoAdvanceMs > 0 &&
    !pauseAutoCycle &&
    !isHovered &&
    !isPausedByUser &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timer = window.setInterval(() => {
      setInternalIndex((prev) => {
        const next = (prev + 1) % scenes.length;
        if (onSelectScene && scenes[next]) {
          onSelectScene(scenes[next].id);
        }
        return next;
      });
    }, autoAdvanceMs);
    return () => window.clearInterval(timer);
  }, [shouldAutoAdvance, autoAdvanceMs, scenes, onSelectScene]);

  if (scenes.length === 0) return null;

  const activeScene = scenes[currentIndex] || scenes[0];
  const palette = ACCENT_MAP[activeScene.accent || 'cyan'];

  const goToIndex = (nextIdx: number) => {
    const normalized = (nextIdx + scenes.length) % scenes.length;
    setInternalIndex(normalized);
    if (onSelectScene && scenes[normalized]) {
      onSelectScene(scenes[normalized].id);
    }
  };

  return (
    <SpotlightSurface
      spotColor={palette.spot}
      style={{ borderColor: palette.border }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-[22px] border overflow-hidden bg-[#031B28] shadow-[0_22px_58px_rgba(0,10,18,0.52)] light:bg-white light:shadow-[0_18px_46px_rgba(8,42,58,0.12)] ${VARIANT_HEIGHT[variant]} ${className}`}
    >
      {/* Top specular highlight */}
      <div
        className="absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-white/35 light:via-[#06948A]/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Crossfading Image Layers */}
      {scenes.map((scene, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={scene.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isActive
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-[1.04] z-0 pointer-events-none'
            }`}
          >
            <img
              src={scene.image}
              alt={isActive ? scene.imageAlt : ''}
              className={`w-full h-full object-cover ${
                scene.imagePosition || 'object-center'
              } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        );
      })}

      {/* Atmospheric Readability Scrim (Theme-aware) */}
      <div
        className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#02141F]/95 via-[#021826]/45 to-[#021826]/20 light:from-[#06202E]/90 light:via-[#06202E]/35 light:to-transparent"
        aria-hidden="true"
      />

      {/* Top HUD Bar: Live Event Pill + Scene Controls */}
      <div className="absolute inset-x-0 top-0 z-30 p-3.5 sm:p-4 flex items-center justify-between gap-2">
        <div
          key={`badge-${activeScene.id}`}
          className={`ga-panel-pop inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-md text-[11px] font-bold uppercase tracking-[0.08em] ${palette.pillBg} ${palette.pillText}`}
        >
          <span
            className={`w-2 h-2 rounded-full ${palette.dot} ${
              !prefersReducedMotion ? 'animate-pulse' : ''
            }`}
            aria-hidden="true"
          />
          <span className="truncate max-w-[210px] sm:max-w-[260px]">
            {activeScene.badge}
          </span>
        </div>

        {showControls && scenes.length > 1 && (
          <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#021622]/75 backdrop-blur-md px-1.5 py-1 light:border-[#0B4256]/15 light:bg-white/90">
            <button
              type="button"
              onClick={() => goToIndex(currentIndex - 1)}
              aria-label="Previous preview"
              className="w-6 h-6 rounded-full flex items-center justify-center text-[#D7ECF2] hover:text-white hover:bg-white/10 light:text-[#244656] light:hover:bg-[#06948A]/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-[10.5px] font-bold tabular-nums text-[#D7ECF2] light:text-[#082433]">
              0{currentIndex + 1}/0{scenes.length}
            </span>
            <button
              type="button"
              onClick={() => goToIndex(currentIndex + 1)}
              aria-label="Next preview"
              className="w-6 h-6 rounded-full flex items-center justify-center text-[#D7ECF2] hover:text-white hover:bg-white/10 light:text-[#244656] light:hover:bg-[#06948A]/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            {!pauseAutoCycle && autoAdvanceMs > 0 && (
              <button
                type="button"
                onClick={() => setIsPausedByUser((p) => !p)}
                aria-label={isPausedByUser ? 'Resume preview cycle' : 'Pause preview cycle'}
                className="w-6 h-6 rounded-full flex items-center justify-center text-[#9ED4DF] hover:text-white hover:bg-white/10 light:text-[#057D74] light:hover:bg-[#06948A]/10 transition-colors cursor-pointer"
              >
                {isPausedByUser ? (
                  <Play className="w-3 h-3 fill-current" />
                ) : (
                  <Pause className="w-3 h-3" />
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Bottom Dynamic Text Dock */}
      <div className="absolute inset-x-0 bottom-0 z-30 p-3.5 sm:p-4">
        <div
          key={`copy-${activeScene.id}`}
          className="ga-panel-pop rounded-2xl border border-white/14 bg-[#031B28]/84 backdrop-blur-md px-4 py-3 sm:px-4.5 sm:py-3.5 shadow-[0_12px_28px_rgba(0,8,16,0.42)] light:border-white/60 light:bg-white/92 light:shadow-[0_12px_28px_rgba(8,42,58,0.16)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={`font-bold text-white light:text-[#082433] leading-snug ${
                  variant === 'compact'
                    ? 'text-[14px] sm:text-[15px]'
                    : 'text-[15.5px] sm:text-[17px]'
                }`}
              >
                {activeScene.headline}
              </h3>
              <p
                className={`mt-1 text-[#CEE3EA] light:text-[#355464] leading-snug ${
                  variant === 'compact'
                    ? 'text-[12px] line-clamp-2'
                    : 'text-[12.5px] sm:text-[13.5px]'
                }`}
              >
                {activeScene.caption}
              </p>
            </div>
          </div>

          {activeScene.tags && activeScene.tags.length > 0 && variant !== 'compact' && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {activeScene.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.08] border border-white/10 text-[#DCEEF3] light:bg-[#E5F7F5] light:border-[#06948A]/22 light:text-[#056D65]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Interactive Scene Dots + Progress Bar */}
          {scenes.length > 1 && (
            <div className="mt-3 flex items-center gap-2">
              {scenes.map((scene, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    aria-label={`Show ${scene.headline}`}
                    aria-pressed={active}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      active
                        ? 'flex-1 bg-white/20 light:bg-[#0B4256]/15'
                        : 'w-6 bg-white/20 hover:bg-white/35 light:bg-[#0B4256]/18 light:hover:bg-[#0B4256]/32'
                    }`}
                  >
                    {active && (
                      <span
                        key={`${scene.id}-${shouldAutoAdvance ? 'auto' : 'static'}`}
                        className={`block h-full rounded-full bg-gradient-to-r ${palette.progress} ${
                          shouldAutoAdvance ? 'ga-stage-progress' : 'w-full'
                        }`}
                        style={
                          shouldAutoAdvance
                            ? { animationDuration: `${autoAdvanceMs}ms` }
                            : undefined
                        }
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </SpotlightSurface>
  );
};
