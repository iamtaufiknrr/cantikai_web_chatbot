import { useState, useEffect, useMemo } from 'react';
import { UserProfile } from '../types';

const STORAGE_KEY = 'cantik-profile';

const defaultProfile: UserProfile = {
  name: undefined,
  skinType: undefined,
  concerns: [],
  sensitivities: [],
  goals: [],
  environment: undefined,
  notes: undefined,
};

const sanitizeProfile = (profile: Partial<UserProfile> | null | undefined): UserProfile => {
  if (!profile || typeof profile !== 'object') {
    return { ...defaultProfile };
  }

  return {
    name: typeof profile.name === 'string' ? profile.name : undefined,
    skinType: typeof profile.skinType === 'string' ? profile.skinType : undefined,
    concerns: Array.isArray(profile.concerns)
      ? (profile.concerns.filter((item): item is string => typeof item === 'string') as string[])
      : [],
    sensitivities: Array.isArray(profile.sensitivities)
      ? (profile.sensitivities.filter((item): item is string => typeof item === 'string') as string[])
      : [],
    goals: Array.isArray(profile.goals)
      ? (profile.goals.filter((item): item is string => typeof item === 'string') as string[])
      : [],
    environment: typeof profile.environment === 'string' ? profile.environment : undefined,
    notes: typeof profile.notes === 'string' ? profile.notes : undefined,
  };
};

export const useProfile = () => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return { ...defaultProfile };
      const parsed = JSON.parse(stored) as Partial<UserProfile>;
      return sanitizeProfile(parsed);
    } catch (error) {
      console.warn('Failed to load profile from storage:', error);
      return { ...defaultProfile };
    }
  });

  const hasProfileData = useMemo(() => {
    return (
      !!profile.name ||
      !!profile.skinType ||
      profile.concerns.length > 0 ||
      profile.sensitivities.length > 0 ||
      profile.goals.length > 0 ||
      !!profile.environment ||
      !!profile.notes
    );
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.warn('Failed to persist profile to storage:', error);
    }
  }, [profile]);

  const updateProfile = (changes: Partial<UserProfile>) => {
    setProfile((prev) => sanitizeProfile({ ...prev, ...changes }));
  };

  const resetProfile = () => {
    setProfile({ ...defaultProfile });
  };

  return {
    profile,
    hasProfileData,
    updateProfile,
    resetProfile,
  };
};
