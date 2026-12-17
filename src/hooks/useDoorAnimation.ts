"use client";

import { useState, useCallback, useEffect } from "react";
import { DOOR_TIMING } from "@/lib/animations";

interface UseDoorAnimationOptions {
  autoOpen?: boolean;
}

export function useDoorAnimation({
  autoOpen = false,
}: UseDoorAnimationOptions = {}) {
  const [isOpen, setIsOpen] = useState(false);

  const openDoors = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeDoors = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleDoors = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!autoOpen) return;
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, DOOR_TIMING.autoOpenDelayMs);
    return () => clearTimeout(timer);
  }, [autoOpen]);

  return {
    isOpen,
    openDoors,
    closeDoors,
    toggleDoors,
  };
}
