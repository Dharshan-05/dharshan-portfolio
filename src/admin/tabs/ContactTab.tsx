import React from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput } from '../AdminInputs';
import { Mail, Shield, Share2 } from 'lucide-react';

interface ContactTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const ContactTab: React.FC<ContactTabProps> = ({ data, onChange }) => {
  const contact = data.contact;
  const links = contact.links;
  const footer = data.footer;

  const updateContactField = (field: keyof typeof contact, value: unknown) => {
    onChange({
      ...data,
      contact: {
        ...contact,
        [field]: value,
      },
    });
  };

  const updateLink = (
    key: keyof typeof links,
    field: 'url' | 'display' | 'label',
    value: string
  ) => {
    onChange({
      ...data,
      contact: {
        ...contact,
        links: {
          ...links,
          [key]: {
            ...links[key],
            [field]: value,
          },
        },
      },
    });
  };

  const updateFooterField = (field: keyof typeof footer, value: string) => {
    onChange({
      ...data,
      footer: {
        ...footer,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Contact Headings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-silver-dim/15">
          <Mail className="w-5 h-5 text-crimson-laser" />
          <h3 className="text-base font-display font-bold text-silver-specular">
            COMMUNICATION CHANNELS & TRANSMISSION PROTOCOLS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="MAIN HEADLINE"
            value={contact.mainHeadline}
            onChange={(val) => updateContactField('mainHeadline', val)}
            placeholder="LET'S BUILD SOMETHING INTELLIGENT."
          />
          <TextInput
            label="PHYSICAL LOCATION"
            value={contact.location}
            onChange={(val) => updateContactField('location', val)}
            placeholder="Coimbatore, Tamil Nadu, India"
          />
        </div>

        <TextAreaInput
          label="SUPPORTING COPY"
          value={contact.supportingCopy}
          onChange={(val) => updateContactField('supportingCopy', val)}
          rows={3}
          description="Invitation copy displayed above the transmission console"
        />

        <TextInput
          label="COLLABORATION AVAILABILITY"
          value={contact.availability}
          onChange={(val) => updateContactField('availability', val)}
          description="Open status banner displayed on contact card"
        />
      </div>

      {/* Verified Professional Links */}
      <div className="p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/60 space-y-5">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver-bright uppercase">
          <Share2 className="w-4 h-4 text-crimson-laser" />
          <span>VERIFIED HYPERLINKS & PROFILES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="PUBLIC CONTACT EMAIL"
            value={links.email.url.replace('mailto:', '')}
            onChange={(val) => {
              updateLink('email', 'url', `mailto:${val}`);
              updateLink('email', 'display', val);
            }}
            description="Exposed public contact email"
            mono
          />

          <TextInput
            label="GITHUB PROFILE URL"
            value={links.github.url}
            onChange={(val) => updateLink('github', 'url', val)}
            description="github.com/Dharshan-05"
            mono
          />

          <TextInput
            label="LINKEDIN PROFILE URL"
            value={links.linkedin.url}
            onChange={(val) => updateLink('linkedin', 'url', val)}
            description="Exact verified LinkedIn profile link"
            mono
          />

          <TextInput
            label="HACKERRANK PROFILE URL"
            value={links.hackerrank.url}
            onChange={(val) => updateLink('hackerrank', 'url', val)}
            description="hackerrank.com/profile/dharshan2356"
            mono
          />

          <TextInput
            label="ALL REPOSITORIES DIRECTORY LINK"
            value={links.allRepositories.url}
            onChange={(val) => updateLink('allRepositories', 'url', val)}
            description="Target URL for 'View All 24 Repositories'"
            mono
          />

          <TextInput
            label="TECHNICAL DOSSIER (RESUME PDF PATH)"
            value={links.resume.url}
            onChange={(val) => updateLink('resume', 'url', val)}
            description="Served locally from public/resume.pdf"
            mono
          />
        </div>
      </div>

      {/* Universal Footer Settings */}
      <div className="p-6 rounded-2xl border border-silver-dim/20 bg-black-deep/60 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver-bright uppercase">
          <Shield className="w-4 h-4 text-crimson-laser" />
          <span>UNIVERSAL FOOTER CONFIGURATION</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="COPYRIGHT NOTICE"
            value={footer.copyright}
            onChange={(val) => updateFooterField('copyright', val)}
          />
          <TextInput
            label="MICRO STATUS TELEMETRY"
            value={footer.systemStatus}
            onChange={(val) => updateFooterField('systemStatus', val)}
            mono
          />
        </div>

        <TextInput
          label="THREE-COLOUR DESIGN LAW NOTICE"
          value={footer.lawNotice}
          onChange={(val) => updateFooterField('lawNotice', val)}
          description="Statement verifying compliance with Black, Silver, and Crimson design laws"
        />
      </div>
    </div>
  );
};
