'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTimelineState, useFloorStore } from '@/store/useFloorStore';
import { getTimelinePosition, getDateFromPosition, formatDateForView } from '@/lib/date-utils';
import { scrubberHandleVariants } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function TimelineScrubber() {
  const timelineState = useTimelineState();
  const setCurrentDate = useFloorStore((state) => state.setCurrentDate);
  const setTimelineState = useFloorStore((state) => state.setTimelineState);

  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const { currentDate, minDate, maxDate, isPlaying, playbackSpeed } = timelineState;

  // Calculate current position percentage
  const currentPosition = getTimelinePosition(currentDate, minDate, maxDate);

  // Handle drag
  const handleDrag = (clientX: number) => {
    if (!trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPercentage = Math.max(0, Math.min(100, percentage));

    const newDate = getDateFromPosition(clampedPercentage, minDate, maxDate);
    setCurrentDate(newDate);
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleDrag(e.clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      handleDrag(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleDrag(e.touches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging && e.touches[0]) {
      handleDrag(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Add/remove event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleTouchEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging]);

  // Playback effect
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const newDate = new Date(currentDate);
      newDate.setMonth(newDate.getMonth() + 1 * playbackSpeed);

      if (newDate > maxDate) {
        setCurrentDate(minDate);
      } else {
        setCurrentDate(newDate);
      }
    }, 1000 / playbackSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, currentDate, minDate, maxDate]);

  // Play/Pause toggle
  const togglePlayback = () => {
    setTimelineState({ isPlaying: !isPlaying });
  };

  // Speed controls
  const speeds = [0.5, 1, 2, 4];
  const cycleSpeed = () => {
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setTimelineState({ playbackSpeed: speeds[nextIndex] });
  };

  return (
    <div className="w-full bg-gray-800 border-t border-gray-700 p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Date display and controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={togglePlayback}
              className="w-10 h-10 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>

            <button
              onClick={cycleSpeed}
              className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors"
            >
              {playbackSpeed}x
            </button>

            <div className="text-white font-medium">
              {formatDateForView(currentDate, timelineState.viewMode)}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>{formatDateForView(minDate, timelineState.viewMode)}</span>
            <span>→</span>
            <span>{formatDateForView(maxDate, timelineState.viewMode)}</span>
          </div>
        </div>

        {/* Timeline track */}
        <div className="relative">
          <div
            ref={trackRef}
            className="relative h-12 bg-gray-700 rounded-lg cursor-pointer overflow-hidden"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Progress bar */}
            <motion.div
              className="absolute top-0 left-0 h-full bg-blue-600/30"
              style={{ width: `${currentPosition}%` }}
              initial={false}
              animate={{ width: `${currentPosition}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />

            {/* Scrubber handle */}
            <motion.div
              className="absolute top-0 h-full w-1 bg-blue-500 shadow-lg"
              style={{ left: `${currentPosition}%` }}
              initial={false}
              animate={{ left: `${currentPosition}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-8 bg-blue-500 rounded-full shadow-lg cursor-grab active:cursor-grabbing"
                variants={scrubberHandleVariants}
                initial="initial"
                whileHover="hover"
                animate={isDragging ? 'drag' : 'initial'}
              />
            </motion.div>

            {/* Timeline markers */}
            <div className="absolute inset-0 flex items-center px-2">
              {Array.from({ length: 12 }, (_, i) => {
                const date = new Date(minDate);
                date.setMonth(minDate.getMonth() + i * 2);
                if (date > maxDate) return null;

                const position = getTimelinePosition(date, minDate, maxDate);

                return (
                  <div
                    key={i}
                    className="absolute h-2 w-px bg-gray-600"
                    style={{ left: `${position}%` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
