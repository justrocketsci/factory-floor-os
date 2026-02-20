/**
 * Date utilities for Factory Floor OS
 * Handles date formatting, calculations, and timeline operations
 */

import {
  format,
  startOfMonth,
  endOfMonth,
  startOfQuarter,
  endOfQuarter,
  startOfYear,
  endOfYear,
  addMonths,
  addQuarters,
  addYears,
  differenceInMonths,
  differenceInQuarters,
  differenceInYears,
  isSameMonth,
  isSameQuarter,
  isSameYear,
} from 'date-fns';

import { TimelineViewMode } from '@/types/core';

/**
 * Format date for display based on view mode
 */
export function formatDateForView(
  date: Date,
  viewMode: TimelineViewMode
): string {
  switch (viewMode) {
    case 'month':
      return format(date, 'MMM yyyy');
    case 'quarter':
      return `Q${Math.ceil((date.getMonth() + 1) / 3)} ${format(date, 'yyyy')}`;
    case 'year':
      return format(date, 'yyyy');
    default:
      return format(date, 'MMM yyyy');
  }
}

/**
 * Format date for timeline marker
 */
export function formatTimelineMarker(
  date: Date,
  viewMode: TimelineViewMode
): string {
  switch (viewMode) {
    case 'month':
      return format(date, 'MMM');
    case 'quarter':
      return `Q${Math.ceil((date.getMonth() + 1) / 3)}`;
    case 'year':
      return format(date, 'yyyy');
    default:
      return format(date, 'MMM');
  }
}

/**
 * Get start of period based on view mode
 */
export function getStartOfPeriod(
  date: Date,
  viewMode: TimelineViewMode
): Date {
  switch (viewMode) {
    case 'month':
      return startOfMonth(date);
    case 'quarter':
      return startOfQuarter(date);
    case 'year':
      return startOfYear(date);
    default:
      return startOfMonth(date);
  }
}

/**
 * Get end of period based on view mode
 */
export function getEndOfPeriod(
  date: Date,
  viewMode: TimelineViewMode
): Date {
  switch (viewMode) {
    case 'month':
      return endOfMonth(date);
    case 'quarter':
      return endOfQuarter(date);
    case 'year':
      return endOfYear(date);
    default:
      return endOfMonth(date);
  }
}

/**
 * Add period to date based on view mode
 */
export function addPeriod(
  date: Date,
  amount: number,
  viewMode: TimelineViewMode
): Date {
  switch (viewMode) {
    case 'month':
      return addMonths(date, amount);
    case 'quarter':
      return addQuarters(date, amount);
    case 'year':
      return addYears(date, amount);
    default:
      return addMonths(date, amount);
  }
}

/**
 * Get difference between dates in periods
 */
export function getDifferenceInPeriods(
  date1: Date,
  date2: Date,
  viewMode: TimelineViewMode
): number {
  switch (viewMode) {
    case 'month':
      return differenceInMonths(date1, date2);
    case 'quarter':
      return differenceInQuarters(date1, date2);
    case 'year':
      return differenceInYears(date1, date2);
    default:
      return differenceInMonths(date1, date2);
  }
}

/**
 * Check if two dates are in the same period
 */
export function isSamePeriod(
  date1: Date,
  date2: Date,
  viewMode: TimelineViewMode
): boolean {
  switch (viewMode) {
    case 'month':
      return isSameMonth(date1, date2);
    case 'quarter':
      return isSameQuarter(date1, date2);
    case 'year':
      return isSameYear(date1, date2);
    default:
      return isSameMonth(date1, date2);
  }
}

/**
 * Generate array of dates between start and end
 */
export function generateDateRange(
  startDate: Date,
  endDate: Date,
  viewMode: TimelineViewMode
): Date[] {
  const dates: Date[] = [];
  let currentDate = getStartOfPeriod(startDate, viewMode);
  const end = getEndOfPeriod(endDate, viewMode);

  while (currentDate <= end) {
    dates.push(new Date(currentDate));
    currentDate = addPeriod(currentDate, 1, viewMode);
  }

  return dates;
}

/**
 * Calculate position percentage on timeline
 */
export function getTimelinePosition(
  date: Date,
  minDate: Date,
  maxDate: Date
): number {
  const total = maxDate.getTime() - minDate.getTime();
  const current = date.getTime() - minDate.getTime();
  return Math.max(0, Math.min(100, (current / total) * 100));
}

/**
 * Get date from timeline position percentage
 */
export function getDateFromPosition(
  position: number,
  minDate: Date,
  maxDate: Date
): Date {
  const total = maxDate.getTime() - minDate.getTime();
  const offset = (position / 100) * total;
  return new Date(minDate.getTime() + offset);
}

/**
 * Snap date to period boundary
 */
export function snapDateToPeriod(
  date: Date,
  viewMode: TimelineViewMode
): Date {
  return getStartOfPeriod(date, viewMode);
}

/**
 * Format date range
 */
export function formatDateRange(startDate: Date, endDate: Date): string {
  return `${format(startDate, 'MMM yyyy')} - ${format(endDate, 'MMM yyyy')}`;
}

/**
 * Get duration in human-readable format
 */
export function getDurationString(startDate: Date, endDate: Date): string {
  const months = differenceInMonths(endDate, startDate);

  if (months < 1) {
    return '< 1 month';
  } else if (months === 1) {
    return '1 month';
  } else if (months < 12) {
    return `${months} months`;
  } else {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (remainingMonths === 0) {
      return years === 1 ? '1 year' : `${years} years`;
    } else {
      return `${years}y ${remainingMonths}m`;
    }
  }
}

/**
 * Check if date is within range
 */
export function isDateInRange(
  date: Date,
  startDate: Date,
  endDate: Date
): boolean {
  return date >= startDate && date <= endDate;
}
