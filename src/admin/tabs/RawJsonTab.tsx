import React, { useState, useEffect } from 'react';
import { PortfolioData, usePortfolioManager } from '@/context/PortfolioContext';
import { FileCode, Copy, Check, Download, Upload, AlertCircle, RefreshCw } from 'lucide-react';
import { playMetallicTick, initAudio } from '@/utils/audio';

interface RawJsonTabProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
  onNotify: (msg: string) => void;
}

export const RawJsonTab: React.FC<RawJsonTabProps> = ({ data, onChange, onNotify }) => {
  const { exportJson, importJson, generateTypeScriptCode } = usePortfolioManager();
  const [jsonText, setJsonText] = useState<string>(() => JSON.stringify(data, null, 2));
  const [parseError, setParseError] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<'json' | 'ts' | null>(null);

  useEffect(() => {
    setJsonText(JSON.stringify(data, null, 2));
    setParseError(null);
  }, [data]);

  const handleJsonChange = (val: string) => {
    setJsonText(val);
    try {
      JSON.parse(val);
      setParseError(null);
    } catch (err) {
      setParseError((err as Error).message);
    }
  };

  const handleApplyJson = () => {
    initAudio();
    try {
      const parsed = JSON.parse(jsonText);
      onChange(parsed);
      playMetallicTick(2000, 0.08);
      onNotify('JSON schema parsed and applied successfully.');
    } catch (err) {
      setParseError((err as Error).message);
    }
  };

  const handleFormatJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setJsonText(JSON.stringify(parsed, null, 2));
      setParseError(null);
    } catch (err) {
      setParseError((err as Error).message);
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonText);
    setCopiedType('json');
    onNotify('Raw JSON copied to clipboard.');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleCopyTsCode = () => {
    const tsCode = generateTypeScriptCode();
    navigator.clipboard.writeText(tsCode);
    setCopiedType('ts');
    onNotify('TypeScript PORTFOLIO_CONFIG code copied to clipboard.');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const res = importJson(content);
      if (res.success) {
        onNotify('Backup JSON successfully imported and restored.');
      } else {
        setParseError(res.error || 'Failed to import JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-silver-dim/15">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5 text-crimson-laser" />
          <div>
            <h3 className="text-base font-display font-bold text-silver-specular">
              RAW JSON & TYPESCRIPT CODE GENERATOR
            </h3>
            <p className="text-xs font-mono text-silver-dim">
              Direct low-level JSON access with syntax validation, local file backup import/export, and TypeScript generation.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-bright hover:border-silver-specular transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-crimson-laser" />
            <span>EXPORT .JSON</span>
          </button>

          <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-silver-dim/20 bg-black-surface text-xs font-mono text-silver-bright hover:border-silver-specular transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-crimson-laser" />
            <span>IMPORT .JSON</span>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>

          <button
            type="button"
            onClick={handleCopyTsCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-crimson-laser/40 bg-crimson-dark/20 text-xs font-mono text-crimson-laser hover:bg-crimson-dark/40 transition-colors"
          >
            {copiedType === 'ts' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>COPY TS CONFIG</span>
          </button>
        </div>
      </div>

      {parseError && (
        <div className="p-3.5 rounded-xl border border-crimson-laser/50 bg-crimson-dark/20 flex items-center gap-2 text-xs font-mono text-crimson-laser">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>SYNTAX ERROR: {parseError}</span>
        </div>
      )}

      {/* Editor Surface */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-silver-dim">
          <span>PORTFOLIO_CONFIG JSON BUFFER</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleFormatJson}
              className="hover:text-silver-bright flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>FORMAT JSON</span>
            </button>
            <button
              type="button"
              onClick={handleCopyJson}
              className="hover:text-silver-bright flex items-center gap-1"
            >
              {copiedType === 'json' ? <Check className="w-3 h-3 text-crimson-laser" /> : <Copy className="w-3 h-3" />}
              <span>COPY BUFFER</span>
            </button>
          </div>
        </div>

        <textarea
          rows={22}
          value={jsonText}
          onChange={(e) => handleJsonChange(e.target.value)}
          spellCheck={false}
          className="w-full p-4 rounded-xl bg-black-deep border border-silver-dim/20 text-silver-specular font-mono text-xs leading-relaxed focus:border-crimson-laser focus:outline-none focus:ring-1 focus:ring-crimson-laser transition-all"
        />

        <div className="flex items-center justify-between pt-2">
          <span className="text-[11px] font-mono text-silver-dim">
            Pressing Apply validates and writes this JSON directly into live memory and localStorage.
          </span>

          <button
            type="button"
            onClick={handleApplyJson}
            disabled={Boolean(parseError)}
            className="px-6 py-2.5 rounded-lg bg-crimson-dark border border-crimson-laser text-silver-specular font-mono text-xs font-semibold hover:bg-crimson-vibrant transition-all disabled:opacity-40 disabled:pointer-events-none"
          >
            APPLY JSON CHANGES
          </button>
        </div>
      </div>
    </div>
  );
};
