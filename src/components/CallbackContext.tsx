"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface CallbackContextValue {
  isOpen: boolean;
  defaultService: string;
  openModal: (service?: string) => void;
  closeModal: () => void;
}

const CallbackContext = createContext<CallbackContextValue | null>(null);

export function CallbackProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  const openModal = useCallback((service?: string) => {
    setDefaultService(service ?? "");
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <CallbackContext.Provider
      value={{ isOpen, defaultService, openModal, closeModal }}
    >
      {children}
    </CallbackContext.Provider>
  );
}

export function useCallbackModal() {
  const ctx = useContext(CallbackContext);
  if (!ctx) {
    throw new Error("useCallbackModal must be used inside CallbackProvider");
  }
  return ctx;
}
