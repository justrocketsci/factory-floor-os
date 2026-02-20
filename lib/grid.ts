/**
 * Grid utilities for Factory Floor OS
 * Handles grid positioning, snapping, and coordinate conversions
 */

import { GridPosition, GridDimensions, Zone } from '@/types/core';

/**
 * Convert grid coordinates to pixel coordinates
 */
export function gridToPixel(
  gridX: number,
  gridY: number,
  cellSize: number
): { x: number; y: number } {
  return {
    x: gridX * cellSize,
    y: gridY * cellSize,
  };
}

/**
 * Convert pixel coordinates to grid coordinates
 */
export function pixelToGrid(
  pixelX: number,
  pixelY: number,
  cellSize: number
): { x: number; y: number } {
  return {
    x: Math.floor(pixelX / cellSize),
    y: Math.floor(pixelY / cellSize),
  };
}

/**
 * Snap coordinates to grid
 */
export function snapToGrid(
  x: number,
  y: number,
  cellSize: number
): { x: number; y: number } {
  return {
    x: Math.round(x / cellSize) * cellSize,
    y: Math.round(y / cellSize) * cellSize,
  };
}

/**
 * Check if a point is within a zone
 */
export function isPointInZone(
  gridX: number,
  gridY: number,
  zone: Zone
): boolean {
  const { x, y, width, height } = zone.gridPosition;
  return (
    gridX >= x &&
    gridX < x + width &&
    gridY >= y &&
    gridY < y + height
  );
}

/**
 * Check if a grid position overlaps with a zone
 */
export function isWithinZone(
  position: GridPosition,
  zone: Zone
): boolean {
  const pos1 = position;
  const pos2 = zone.gridPosition;

  return !(
    pos1.x >= pos2.x + pos2.width ||
    pos1.x + pos1.width <= pos2.x ||
    pos1.y >= pos2.y + pos2.height ||
    pos1.y + pos1.height <= pos2.y
  );
}

/**
 * Find which zone contains a specific grid point
 */
export function findZoneAtPoint(
  gridX: number,
  gridY: number,
  zones: Zone[]
): Zone | null {
  return zones.find((zone) => isPointInZone(gridX, gridY, zone)) || null;
}

/**
 * Calculate grid area (in square units)
 */
export function calculateGridArea(position: GridPosition): number {
  return position.width * position.height;
}

/**
 * Get grid bounds
 */
export function getGridBounds(dimensions: GridDimensions): {
  width: number;
  height: number;
} {
  return {
    width: dimensions.cols * dimensions.cellSize,
    height: dimensions.rows * dimensions.cellSize,
  };
}

/**
 * Clamp grid position to stay within bounds
 */
export function clampToGrid(
  position: GridPosition,
  dimensions: GridDimensions
): GridPosition {
  return {
    x: Math.max(0, Math.min(position.x, dimensions.cols - position.width)),
    y: Math.max(0, Math.min(position.y, dimensions.rows - position.height)),
    width: position.width,
    height: position.height,
  };
}

/**
 * Check if grid position is valid (within bounds)
 */
export function isValidGridPosition(
  position: GridPosition,
  dimensions: GridDimensions
): boolean {
  return (
    position.x >= 0 &&
    position.y >= 0 &&
    position.x + position.width <= dimensions.cols &&
    position.y + position.height <= dimensions.rows
  );
}

/**
 * Get center point of a grid position
 */
export function getGridCenter(position: GridPosition): { x: number; y: number } {
  return {
    x: position.x + position.width / 2,
    y: position.y + position.height / 2,
  };
}

/**
 * Calculate distance between two grid positions
 */
export function getGridDistance(
  pos1: GridPosition,
  pos2: GridPosition
): number {
  const center1 = getGridCenter(pos1);
  const center2 = getGridCenter(pos2);

  const dx = center2.x - center1.x;
  const dy = center2.y - center1.y;

  return Math.sqrt(dx * dx + dy * dy);
}
