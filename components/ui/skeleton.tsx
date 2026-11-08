'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-gradient-to-r from-black/60 via-black/50 to-black/60 bg-[length:200%_100%]',
        className
      )}
    />
  );
}

// Section skeletons for dynamic landing page loading
export function SkeletonHowItWorks() {
  return (
    <section className="relative scroll-mt-24 overflow-hidden py-16 md:py-24 text-zinc-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 md:px-6">
        <Skeleton className="h-[1.6rem] md:h-10 w-64 mb-6 md:mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full mt-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-3xl border border-white/5 bg-black/40 p-2.5 md:p-3.5 space-y-4"
            >
              <Skeleton className="h-[14rem] md:h-[16.25rem] w-full rounded-xl" />
              <Skeleton className="h-5 md:h-6 w-2/3" />
              <Skeleton className="h-3 md:h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkeletonComparisonSection() {
  return (
    <section id="compare" className="relative py-16 md:py-24 overflow-hidden bg-black">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="text-center mb-16">
          <Skeleton className="h-[1.6rem] md:h-[3rem] w-64 mx-auto mb-4" />
          <Skeleton className="h-4 md:h-6 w-80 mx-auto" />
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[600px] rounded-2xl border border-white/5 bg-black/40 overflow-hidden">
            <div className="flex gap-4 px-3 py-4 md:px-4 md:py-6 border-b border-white/10">
              <Skeleton className="h-3 md:h-4 w-1/4" />
              <Skeleton className="h-3 md:h-4 w-1/4" />
              <Skeleton className="h-3 md:h-4 w-1/4" />
            </div>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-4 px-3 py-6 md:px-4 md:py-8 border-b border-white/5">
                <Skeleton className="h-4 md:h-6 w-1/4" />
                <Skeleton className="h-4 md:h-6 w-1/4" />
                <Skeleton className="h-4 md:h-6 w-1/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkeletonTrustTrader() {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <div className="max-w-[990px] mx-auto px-6">
        <Skeleton className="h-[1.6rem] w-48 mx-auto mb-4" />
        <Skeleton className="h-4 md:h-6 w-80 mx-auto mb-16" />
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 p-6 md:p-10 rounded-2xl bg-black/40 border border-white/5">
          <Skeleton className="w-[140px] md:w-[217px] h-[140px] md:h-[217px] shrink-0 rounded-xl" />
          <div className="flex-1 space-y-4 text-center md:text-left">
            <Skeleton className="h-4 md:h-6 w-full" />
            <Skeleton className="h-4 md:h-6 w-3/4" />
            <Skeleton className="h-4 md:h-6 w-2/3" />
            <Skeleton className="h-3 md:h-4 w-24 mt-4 md:mt-8" />
            <Skeleton className="h-3 md:h-4 w-20" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkeletonFAQSection() {
  return (
    <section id="faq" className="relative py-16 md:py-20 overflow-hidden scroll-mt-24">
      <div className="max-w-[826px] mx-auto px-6">
        <Skeleton className="h-[1.6rem] md:h-10 w-64 mx-auto mb-4" />
        <Skeleton className="h-4 md:h-6 w-80 mx-auto mb-12 max-w-lg" />
        <div className="flex flex-col gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-xl bg-black/40 border border-white/5 overflow-hidden">
              <div className="flex items-center justify-between p-4 md:p-6">
                <Skeleton className="h-4 md:h-5 w-3/4" />
                <Skeleton className="w-5 h-5 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkeletonFooter() {
  return (
    <footer className="relative py-16 md:py-20 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-8 md:mb-16">
          <div className="shrink-0 max-w-[140px] md:max-w-[200px]">
            <Skeleton className="h-10 w-[127px]" />
            <Skeleton className="h-4 w-32 mt-4" />
            <div className="flex gap-4 pt-4">
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-6 w-6 rounded-full" />
            </div>
          </div>
          <div className="flex flex-1 justify-center gap-12 md:justify-end md:gap-16">
            <div className="space-y-3 md:space-y-4">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-16" />
            </div>
            <div className="space-y-3 md:space-y-4">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center md:text-left">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    </footer>
  );
}
