import React from 'react';
import { PortfolioData } from '@/context/PortfolioContext';
import { TextInput, TextAreaInput, ToggleInput } from '../AdminInputs';
import { GraduationCap, Award, Plus, Trash2, ShieldCheck } from 'lucide-react';

interface AboutTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export const AboutTab: React.FC<AboutTabProps> = ({ data, onChange }) => {
  const about = data.about;
  const education = about.education;
  const achievements = data.achievements;
  const certifications = data.certifications;

  const updateAboutField = (field: keyof typeof about, value: unknown) => {
    onChange({
      ...data,
      about: {
        ...about,
        [field]: value,
      },
    });
  };

  const updateEducationField = (field: keyof typeof education, value: unknown) => {
    onChange({
      ...data,
      about: {
        ...about,
        education: {
          ...education,
          [field]: value,
        },
      },
    });
  };

  // Achievements handlers
  const handleAddAchievement = () => {
    const newItem = {
      title: 'New Technical Achievement',
      description: 'Documented accomplishment or benchmark.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED' as const,
    };
    onChange({
      ...data,
      achievements: [...achievements, newItem],
    });
  };

  const handleUpdateAchievement = (index: number, field: string, value: string) => {
    const updated = [...achievements];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, achievements: updated });
  };

  const handleDeleteAchievement = (index: number) => {
    onChange({
      ...data,
      achievements: achievements.filter((_, i) => i !== index),
    });
  };

  // Certifications handlers
  const handleAddCertification = () => {
    const newCert = {
      title: 'Professional Technical Certification',
      issuer: 'Issuing Organization',
      description: 'Coursework or credential focus.',
      verified: true,
    };
    onChange({
      ...data,
      certifications: [...certifications, newCert],
    });
  };

  const handleUpdateCertification = (index: number, field: string, value: unknown) => {
    const updated = [...certifications];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, certifications: updated });
  };

  const handleDeleteCertification = (index: number) => {
    onChange({
      ...data,
      certifications: certifications.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-8">
      {/* Editorial Headings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-silver-dim/15">
          <ShieldCheck className="w-5 h-5 text-crimson-laser" />
          <h3 className="text-base font-display font-bold text-silver-specular">
            PERSONAL IDENTITY & EDITORIAL DOSSIER
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="MAIN HEADING"
            value={about.mainHeading}
            onChange={(val) => updateAboutField('mainHeading', val)}
            placeholder="e.g. BEYOND THE CODE."
          />
          <TextInput
            label="SUB HEADING"
            value={about.subHeading}
            onChange={(val) => updateAboutField('subHeading', val)}
            placeholder="e.g. WHO IS DHARSHAN?"
          />
        </div>

        <TextAreaInput
          label="VERIFIED BIOGRAPHICAL NARRATIVE"
          value={about.exactIntro}
          onChange={(val) => updateAboutField('exactIntro', val)}
          rows={7}
          description="Exact multi-paragraph introductory text displayed in the verified profile box"
        />
      </div>

      {/* Verified Education Card */}
      <div className="p-6 rounded-xl border border-silver-dim/20 bg-black-deep/60 space-y-5">
        <div className="flex items-center gap-2 text-sm font-display font-bold text-silver-bright">
          <GraduationCap className="w-4 h-4 text-crimson-laser" />
          <span>ACADEMIC ENROLLMENT & DEGREE PROFILE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="DEGREE PROGRAM"
            value={education.degree}
            onChange={(val) => updateEducationField('degree', val)}
            placeholder="Bachelor of Science in Artificial Intelligence & Data Science"
          />

          <TextInput
            label="INSTITUTION"
            value={education.institution}
            onChange={(val) => updateEducationField('institution', val)}
            placeholder="KPR College of Arts Science and Research"
          />

          <TextInput
            label="ACADEMIC PERIOD"
            value={education.period}
            onChange={(val) => updateEducationField('period', val)}
            placeholder="2024–2027"
            mono
          />

          <TextInput
            label="EXPECTED GRADUATION"
            value={education.expectedGraduation}
            onChange={(val) => updateEducationField('expectedGraduation', val)}
            placeholder="2027"
            mono
          />

          <TextInput
            label="CAMPUS LOCATION"
            value={education.location}
            onChange={(val) => updateEducationField('location', val)}
            placeholder="Coimbatore, Tamil Nadu, India"
          />

          <TextInput
            label="ACADEMIC STATUS BADGE"
            value={education.academicStatus}
            onChange={(val) => updateEducationField('academicStatus', val)}
            placeholder="Active Undergraduate (In Progress)"
            mono
          />
        </div>

        <ToggleInput
          label="DISCLOSE CGPA SCORE"
          checked={Boolean(education.cgpa)}
          onChange={(checked) => updateEducationField('cgpa', checked ? '8.5' : null)}
          description="Hidden by default to respect academic scheduling, toggle on if desired"
        />

        {education.cgpa && (
          <TextInput
            label="ENTER CGPA VALUE"
            value={education.cgpa}
            onChange={(val) => updateEducationField('cgpa', val)}
            placeholder="e.g. 8.65"
            mono
          />
        )}
      </div>

      {/* Certifications Manager */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-crimson-laser" />
            <h4 className="text-sm font-display font-bold text-silver-specular">
              PROFILE README CERTIFICATIONS ({certifications.length})
            </h4>
          </div>
          <button
            type="button"
            onClick={handleAddCertification}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-bright hover:border-crimson-laser transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-crimson-laser" />
            <span>ADD CERTIFICATION</span>
          </button>
        </div>

        <div className="space-y-3">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-silver-dim/15 bg-black-surface/40 flex flex-col md:flex-row gap-4 items-start justify-between"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 w-full">
                <TextInput
                  label="CERTIFICATE TITLE"
                  value={cert.title}
                  onChange={(val) => handleUpdateCertification(index, 'title', val)}
                />
                <TextInput
                  label="ISSUER"
                  value={cert.issuer}
                  onChange={(val) => handleUpdateCertification(index, 'issuer', val)}
                />
                <TextInput
                  label="CREDENTIAL DESCRIPTION"
                  value={cert.description}
                  onChange={(val) => handleUpdateCertification(index, 'description', val)}
                />
              </div>
              <button
                type="button"
                onClick={() => handleDeleteCertification(index)}
                className="p-2 text-silver-dim hover:text-crimson-laser transition-colors mt-6"
                title="Delete certification"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Candidate Achievements Manager */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-silver-dim/15">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-crimson-laser" />
            <h4 className="text-sm font-display font-bold text-silver-specular">
              DOCUMENTED HIGHLIGHTS & BENCHMARKS ({achievements.length})
            </h4>
          </div>
          <button
            type="button"
            onClick={handleAddAchievement}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-bright hover:border-crimson-laser transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-crimson-laser" />
            <span>ADD BENCHMARK</span>
          </button>
        </div>

        <div className="space-y-3">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-silver-dim/15 bg-black-surface/40 flex flex-col md:flex-row gap-4 items-start justify-between"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 w-full">
                <TextInput
                  label="ACHIEVEMENT TITLE"
                  value={item.title}
                  onChange={(val) => handleUpdateAchievement(index, 'title', val)}
                />
                <TextInput
                  label="DESCRIPTION & METRICS"
                  value={item.description}
                  onChange={(val) => handleUpdateAchievement(index, 'description', val)}
                />
                <TextInput
                  label="SOURCE PROVENANCE"
                  value={item.source}
                  onChange={(val) => handleUpdateAchievement(index, 'source', val)}
                  mono
                />
              </div>
              <button
                type="button"
                onClick={() => handleDeleteAchievement(index)}
                className="p-2 text-silver-dim hover:text-crimson-laser transition-colors mt-6"
                title="Delete achievement"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
