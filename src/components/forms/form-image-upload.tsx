'use client';

import { useCallback, useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2, Upload } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { mediaService } from '@/services/media.service';
import { mediaUrlFromUploadResponse, resolveMediaUrl } from '@/lib/media-url';
import { toast } from 'sonner';

interface FormImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  error?: string;
  hint?: string;
}

export function FormImageUpload({
  value = '',
  onChange,
  label = 'Featured image',
  error,
  hint = 'JPEG, PNG, GIF or WebP — max 5MB',
}: FormImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const previewUrl = value ? resolveMediaUrl(value) : '';

  const handleImageError = () => {
    toast.error('Image failed to load. Check that the API server is running.');
  };

  const uploadFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) {
        toast.error('Please choose an image file');
        return;
      }
      setUploading(true);
      setProgress(0);
      try {
        const { data } = await mediaService.upload(file, setProgress);
        if (data.success && data.data) {
          onChange(mediaUrlFromUploadResponse(data.data));
          toast.success('Image uploaded');
        }
      } catch {
        toast.error('Upload failed');
      } finally {
        setUploading(false);
        setProgress(0);
      }
    },
    [onChange]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = '';
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {previewUrl ? (
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Preview"
            className="max-h-56 w-full object-cover"
            onError={handleImageError}
          />
          <div className="absolute right-2 top-2 flex gap-1">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="h-8 bg-white/95 shadow-sm"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              Replace
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="h-8 bg-white/95 text-red-600 shadow-sm hover:text-red-700"
              onClick={() => onChange('')}
              disabled={uploading}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={cn(
            'flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors',
            dragOver
              ? 'border-blue-500 bg-blue-50'
              : 'border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50',
            uploading && 'pointer-events-none opacity-70'
          )}
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          ) : (
            <ImagePlus className="h-8 w-8 text-slate-400" />
          )}
          <span className="text-sm font-medium text-slate-700">
            {uploading ? 'Uploading...' : 'Click or drag image to upload'}
          </span>
          <span className="text-xs text-slate-500">{hint}</span>
        </button>
      )}

      {uploading && progress > 0 && (
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
