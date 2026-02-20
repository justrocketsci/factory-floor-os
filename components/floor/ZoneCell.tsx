'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zone } from '@/types/core';
import { zoneCellVariants } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface ZoneCellProps {
  zone: Zone;
  cellSize: number;
  hasConflict?: boolean;
  utilization?: number; // Percentage of capacity used
}

export function ZoneCell({
  zone,
  cellSize,
  hasConflict = false,
  utilization = 0,
}: ZoneCellProps) {
  const { gridPosition, name, type, color, capacity } = zone;
  const { x, y, width, height } = gridPosition;

  const pixelX = x * cellSize;
  const pixelY = y * cellSize;
  const pixelWidth = width * cellSize;
  const pixelHeight = height * cellSize;

  // Get opacity based on utilization
  const backgroundOpacity = Math.min(utilization / 100, 1) * 0.3;

  return (
    <motion.div
      className={cn(
        'absolute border-4 rounded-lg overflow-hidden transition-all duration-300',
        hasConflict
          ? 'border-red-500 bg-red-500/20 shadow-lg shadow-red-500/50'
          : 'border-gray-700'
      )}
      style={{
        left: pixelX,
        top: pixelY,
        width: pixelWidth,
        height: pixelHeight,
        backgroundColor: hasConflict
          ? 'rgba(239, 68, 68, 0.15)'
          : color
            ? `${color}${Math.round(backgroundOpacity * 255)
                .toString(16)
                .padStart(2, '0')}`
            : undefined,
      }}
      variants={zoneCellVariants}
      initial="initial"
      animate={hasConflict ? 'conflict' : 'animate'}
      whileHover="hover"
    >
      {/* Zone label */}
      <div className="absolute top-2 left-2 right-2">
        <div className="text-xs font-medium text-gray-300 truncate">
          {name}
        </div>
        <div className="text-[10px] text-gray-500 capitalize">{type}</div>
      </div>

      {/* Capacity info */}
      <div className="absolute bottom-2 left-2 right-2">
        <div className="text-[10px] text-gray-500">
          Capacity: {capacity.toLocaleString()} sq ft
        </div>
        {utilization > 0 && (
          <div
            className={cn(
              'text-[10px] font-medium',
              hasConflict ? 'text-red-400' : 'text-gray-400'
            )}
          >
            {utilization.toFixed(1)}% utilized
          </div>
        )}
      </div>

      {/* Conflict indicator */}
      {hasConflict && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            CONFLICT
          </div>
        </div>
      )}
    </motion.div>
  );
}
