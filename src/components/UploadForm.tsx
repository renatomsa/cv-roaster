'use client';
import { useState, useCallback } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { toast } from 'sonner';
import { Upload, FileText, X, Loader2, ChevronDown } from 'lucide-react';
import type { AnalysisResult } from '@/types/analysis';
import LoadingOverlay from './LoadingOverlay';

interface Props {
  onResult: (result: AnalysisResult) => void;
}

export default function UploadForm({ onResult }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [manualJobDesc, setManualJobDesc] = useState('');
  const [showManual, setShowManual] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback((accepted: File[], rejected: FileRejection[]) => {
    if (rejected.length > 0) {
      toast.error('Apenas arquivos PDF são aceitos');
      return;
    }
    if (accepted[0]) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      toast.error('Por favor, envie seu currículo primeiro');
      return;
    }

    setIsLoading(true);
    try {
      const fd = new FormData();
      fd.append('cv', file);
      fd.append('linkedinUrl', linkedinUrl);
      fd.append('manualJobDesc', manualJobDesc);

      const res = await fetch('/api/analyze', { method: 'POST', body: fd });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || 'Falha na análise');
        return;
      }

      if (data.meta?.linkedInFailed && linkedinUrl.trim() && !manualJobDesc.trim()) {
        setShowManual(true);
        toast.warning('Não foi possível acessar o LinkedIn — cole a descrição da vaga manualmente abaixo e reenvie');
        setIsLoading(false);
        return;
      }

      onResult(data.analysis);
    } catch {
      toast.error('Algo deu errado. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* CV Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Seu Currículo (PDF)
            </label>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
                isDragActive
                  ? 'border-violet-500 bg-violet-50 scale-[1.01]'
                  : file
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-slate-300 hover:border-violet-400 hover:bg-violet-50/50'
              }`}
            >
              <input {...getInputProps()} />
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText className="w-8 h-8 text-emerald-500 flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-slate-800">{file.name}</p>
                    <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    className="ml-auto p-1.5 rounded-full hover:bg-slate-200 text-slate-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div>
                  <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm font-medium text-slate-700">
                    {isDragActive
                      ? 'Pode soltar...'
                      : 'Arraste e solte seu currículo, ou clique para buscar'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Apenas PDF · Máx 5MB</p>
                </div>
              )}
            </div>
          </div>

          {/* LinkedIn URL */}
          <div>
            <label htmlFor="linkedin" className="block text-sm font-semibold text-slate-700 mb-2">
              URL da Vaga no LinkedIn{' '}
              <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <input
              id="linkedin"
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://www.linkedin.com/jobs/view/..."
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent placeholder:text-slate-400 bg-white transition-shadow"
            />
            <p className="text-xs text-slate-400 mt-1.5">
              Vamos cruzar suas habilidades com os requisitos da vaga
            </p>
          </div>

          {/* Manual Job Description Toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowManual((v) => !v)}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-violet-600 transition-colors font-medium"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showManual ? 'rotate-180' : ''}`}
              />
              Ou cole a descrição da vaga manualmente
            </button>
            {showManual && (
              <textarea
                value={manualJobDesc}
                onChange={(e) => setManualJobDesc(e.target.value)}
                placeholder="Cole aqui a descrição completa da vaga..."
                rows={6}
                className="mt-3 w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent placeholder:text-slate-400 resize-none bg-white"
              />
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading || !file}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-colors text-sm shadow-lg shadow-violet-600/25 disabled:shadow-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analisando...
              </>
            ) : (
              'Analisar meu Currículo'
            )}
          </button>
        </form>
      </div>
    </>
  );
}
