/**
 * Custom hook for managing view navigation state
 */

import { useState, useCallback } from 'react';
import { View } from '../types';

export function useViewNavigation(initialView: View = 'landing') {
  const [activeView, setActiveView] = useState<View>(initialView);

  const navigateTo = useCallback((view: View) => {
    setActiveView(view);
  }, []);

  const goHome = useCallback(() => {
    setActiveView('landing');
  }, []);

  return {
    activeView,
    navigateTo,
    goHome,
    setActiveView,
  };
}
