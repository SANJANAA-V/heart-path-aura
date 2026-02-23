import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface ChildProfile {
  childName: string;
  childAge: number;
  parentName: string;
  email: string;
  // Parent form answers
  speech?: string;
  eyeContact?: string;
  routine?: string;
  sound?: string;
  social?: string;
  doctorMentioned?: string;
  // Assessment results
  assessmentResult?: {
    level: number;
    emotionScore: number;
    communicationScore: number;
    sensoryScore: number;
    attentionScore: number;
    gptSummary: string;
    weakAreas: string[];
  };
}

interface AuraContextType {
  calmMode: boolean;
  setCalmMode: (v: boolean) => void;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  profile: ChildProfile | null;
  setProfile: (p: ChildProfile | null) => void;
}

const AuraContext = createContext<AuraContextType | undefined>(undefined);

export const AuraProvider = ({ children }: { children: ReactNode }) => {
  const [calmMode, setCalmMode] = useState(() => localStorage.getItem("aura-calm") === "true");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("aura-dark") === "true");
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("aura-logged") === "true");
  const [profile, setProfile] = useState<ChildProfile | null>(() => {
    const saved = localStorage.getItem("aura-profile");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("aura-calm", String(calmMode));
    if (calmMode) {
      document.documentElement.classList.add("calm-mode");
    } else {
      document.documentElement.classList.remove("calm-mode");
    }
  }, [calmMode]);

  useEffect(() => {
    localStorage.setItem("aura-dark", String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("aura-logged", String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    if (profile) localStorage.setItem("aura-profile", JSON.stringify(profile));
    else localStorage.removeItem("aura-profile");
  }, [profile]);

  return (
    <AuraContext.Provider value={{ calmMode, setCalmMode, darkMode, setDarkMode, isLoggedIn, setIsLoggedIn, profile, setProfile }}>
      {children}
    </AuraContext.Provider>
  );
};

export const useAura = () => {
  const ctx = useContext(AuraContext);
  if (!ctx) throw new Error("useAura must be used within AuraProvider");
  return ctx;
};
