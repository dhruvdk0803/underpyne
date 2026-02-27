"use client";

import { useState, useEffect } from 'react';

const TRACKING_KEY = 'up_reading_history';
const BANNER_DISMISSED_KEY = 'up_banner_dismissed';

interface ReadArticle {
  slug: string;
  timestamp: number;
}

export function useReadingTracker(currentSlug?: string) {
  const [shouldShowBanner, setShouldShowBanner] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Get current history
    const historyStr = localStorage.getItem(TRACKING_KEY);
    let history: ReadArticle[] = historyStr ? JSON.parse(historyStr) : [];

    // 2. Filter out articles older than 7 days
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    history = history.filter(item => item.timestamp > sevenDaysAgo);

    // 3. If on an article page, log it
    if (currentSlug) {
      const alreadyRead = history.some(item => item.slug === currentSlug);
      if (!alreadyRead) {
        history.push({ slug: currentSlug, timestamp: Date.now() });
        localStorage.setItem(TRACKING_KEY, JSON.stringify(history));
      }
    }

    // 4. Check if banner should show (read 2+ articles in 7 days, and not dismissed)
    const isDismissed = localStorage.getItem(BANNER_DISMISSED_KEY) === 'true';
    if (history.length >= 2 && !isDismissed && !currentSlug) {
      setShouldShowBanner(true);
    }
  }, [currentSlug]);

  const dismissBanner = () => {
    localStorage.setItem(BANNER_DISMISSED_KEY, 'true');
    setShouldShowBanner(false);
  };

  return { shouldShowBanner, dismissBanner };
}