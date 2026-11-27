import React from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput } from '../AdminInputs';
import { Sparkles, Compass } from 'lucide-react';

interface IdentityTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const IdentityTab: React.FC<IdentityTabProps> = ({ data, onChange }) => {
  const brand = data.brand;

  const updateBrandField = (field: keyof typeof brand, value: string) => {
    onChange({
      ...data,
      brand: {
        ...brand,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-4 border-b border-silver-dim/15">
        <Compass className="w-5 h-5 text-crimson-laser" />
        <div>
          <h3 className="text-base font-display font-bold text-silver-specular">
            BRAND IDENTITY & HERO PROFILES
          </h3>
          <p className="text-xs font-mono text-silver-dim">
            Master positioning, brand moniker, taglines, and hero typographic stage.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextInput
          label="OWNER NAME"
          value={brand.ownerName}
          onChange={(val) => updateBrandField('ownerName', val)}
          description="Legal / verified portfolio owner name"
          placeholder="e.g. Dharshan S"
        />

        <TextInput
          label="BRAND MONIKER"
          value={brand.systemName}
          onChange={(val) => updateBrandField('systemName', val)}
          description="System moniker for headers, stamps, and title"
          placeholder="e.g. DHARSHAN.SYS"
          mono
        />

        <TextInput
          label="PRIMARY TAGLINE"
          value={brand.primaryTagline}
          onChange={(val) => updateBrandField('primaryTagline', val)}
          description="Hero primary banner statement"
          placeholder="e.g. BUILDING INTELLIGENT DIGITAL SYSTEMS."
        />

        <TextInput
          label="SECONDARY CREED"
          value={brand.preferredStatement}
          onChange={(val) => updateBrandField('preferredStatement', val)}
          description="Core developer philosophy motto"
          placeholder="e.g. I EXPLORE. I ENGINEER. I BUILD."
        />
      </div>

      <TextInput
        label="POSITIONING STATEMENT"
        value={brand.positioningLine}
        onChange={(val) => updateBrandField('positioningLine', val)}
        description="Ticker & metadata statement"
        placeholder="e.g. BUILDING SCALABLE FULL-STACK APPLICATIONS. EXPLORING MACHINE LEARNING..."
      />

      <TextAreaInput
        label="HERO PROSE DESCRIPTION"
        value={brand.heroDescription}
        onChange={(val) => updateBrandField('heroDescription', val)}
        rows={3}
        description="Introductory summary displayed under the 3D sculpture stage"
      />

      <TextInput
        label="BROWSER WINDOW TITLE"
        value={brand.websiteTitle}
        onChange={(val) => updateBrandField('websiteTitle', val)}
        description="Document <title> for browser tabs & SEO bookmarks"
      />

      <div className="p-4 rounded-xl border border-silver-dim/15 bg-black-surface/40 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-crimson-laser shrink-0 mt-0.5" />
        <div className="text-xs font-mono text-silver-subtle leading-relaxed">
          <span className="text-silver-bright font-bold">LIVE STAGE BINDING:</span> Edits made here immediately propagate to the Hero Typographic Stage, Document Head, Monograms, and Section Eyebrows.
        </div>
      </div>
    </div>
  );
};
