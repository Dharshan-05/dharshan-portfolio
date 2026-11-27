import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  PORTFOLIO_CONFIG,
  SkillItem,
  FeaturedProjectItem,
  CandidateAchievement,
  CandidateCertification,
} from '@/config/portfolio';

export interface TechnicalArchiveItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url: string;
  isArchived?: boolean;
  stars?: number;
  forks?: number;
}

export interface MilestoneItem {
  year: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  verified: boolean;
  type: string;
}

export interface InteractiveNodeItem {
  id: string;
  label: string;
  role: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  tagline: string;
  type: string;
  description: string;
  interactiveNodes: InteractiveNodeItem[];
  isConceptual?: boolean;
}

export interface ArchitectureLayerItem {
  layer: string;
  title: string;
  role: string;
}

export interface PortfolioData {
  brand: {
    systemName: string;
    ownerName: string;
    primaryTagline: string;
    preferredStatement: string;
    positioningLine: string;
    heroDescription: string;
    websiteTitle: string;
  };
  about: {
    sectionId: string;
    mainHeading: string;
    subHeading: string;
    exactIntro: string;
    education: {
      degree: string;
      institution: string;
      period: string;
      expectedGraduation: string;
      location: string;
      cgpa: string | null;
      academicStatus: string;
    };
  };
  philosophy: Array<{
    number: string;
    title: string;
    summary: string;
    detail: string;
  }>;
  capabilities: {
    sectionId: string;
    mainHeading: string;
    supportingText: string;
    skills: SkillItem[];
  };
  featuredProjects: FeaturedProjectItem[];
  technicalArchive: TechnicalArchiveItem[];
  aiLab: {
    sectionId: string;
    mainHeading: string;
    subHeading: string;
    explorations: ExplorationItem[];
  };
  futureWork: {
    sectionId: string;
    projectTitle: string;
    headline: string;
    status: string;
    isFutureWorkNotice: string;
    description: string;
    potentialArchitecture: ArchitectureLayerItem[];
    technicalFoundation: string[];
  };
  journey: {
    sectionId: string;
    mainHeading: string;
    supportingText: string;
    milestones: MilestoneItem[];
  };
  contact: {
    sectionId: string;
    mainHeadline: string;
    supportingCopy: string;
    links: {
      github: { label: string; url: string; display: string; active: boolean };
      linkedin: { label: string; url: string; display: string; active: boolean };
      hackerrank: { label: string; url: string; display: string; active: boolean };
      email: { label: string; url: string; display: string; active: boolean };
      allRepositories: { label: string; url: string; display: string; active: boolean };
      resume: { label: string; url: string; display: string; active: boolean };
    };
    location: string;
    availability: string;
  };
  footer: {
    copyright: string;
    lawNotice: string;
    systemStatus: string;
  };
  achievements: CandidateAchievement[];
  certifications: CandidateCertification[];
}

const STORAGE_KEY = 'dharshan_sys_portfolio_custom_v1';

interface PortfolioContextType {
  portfolio: PortfolioData;
  isCustomized: boolean;
  savePortfolio: (data: PortfolioData) => void;
  resetToDefaults: () => void;
  exportJson: () => void;
  importJson: (jsonString: string) => { success: boolean; error?: string };
  generateTypeScriptCode: () => string;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...(PORTFOLIO_CONFIG as unknown as PortfolioData),
          ...parsed,
        };
      }
    } catch {
      // Fallback on corrupt JSON
    }
    return JSON.parse(JSON.stringify(PORTFOLIO_CONFIG)) as PortfolioData;
  });

  const [isCustomized, setIsCustomized] = useState<boolean>(() => {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    if (portfolio.brand?.websiteTitle) {
      document.title = portfolio.brand.websiteTitle;
    }
  }, [portfolio.brand?.websiteTitle]);

  const savePortfolio = (newData: PortfolioData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      setPortfolio(newData);
      setIsCustomized(true);
    } catch (err) {
      console.error('Failed to save portfolio to localStorage:', err);
    }
  };

  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    const defaults = JSON.parse(JSON.stringify(PORTFOLIO_CONFIG)) as PortfolioData;
    setPortfolio(defaults);
    setIsCustomized(false);
  };

  const exportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(portfolio, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `dharshan-sys-portfolio-config-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importJson = (jsonString: string): { success: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.brand || !parsed.about || !parsed.capabilities) {
        return { success: false, error: 'Invalid schema: Missing essential brand or about sections' };
      }
      const merged: PortfolioData = {
        ...(PORTFOLIO_CONFIG as unknown as PortfolioData),
        ...parsed,
      };
      savePortfolio(merged);
      return { success: true };
    } catch (err) {
      return { success: false, error: (err as Error).message || 'Invalid JSON format' };
    }
  };

  const generateTypeScriptCode = (): string => {
    return `/**
 * DHARSHAN.SYS — CENTRAL PORTFOLIO CONFIGURATION
 * Exported from Obsidian Content Studio on ${new Date().toISOString()}
 */

export const PORTFOLIO_CONFIG = ${JSON.stringify(portfolio, null, 2)} as const;
`;
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        isCustomized,
        savePortfolio,
        resetToDefaults,
        exportJson,
        importJson,
        generateTypeScriptCode,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioData => {
  const context = useContext(PortfolioContext);
  if (!context) {
    return PORTFOLIO_CONFIG as unknown as PortfolioData;
  }
  return context.portfolio;
};

export const usePortfolioManager = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolioManager must be used within a PortfolioProvider');
  }
  return context;
};
