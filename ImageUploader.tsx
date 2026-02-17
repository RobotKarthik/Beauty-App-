import { useState, useCallback } from 'react';
import { Upload, X, Camera, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  previewUrl: string | null;
  onClear: () => void;
}

export function ImageUploader({ 
  onImageSelect, 
  selectedImage, 
  previewUrl, 
  onClear 
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateImage = (file: File): boolean => {
    setError(null);
    
    // Check file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return false;
    }
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Image must be smaller than 10MB');
      return false;
    }
    
    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && validateImage(file)) {
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateImage(file)) {
      onImageSelect(file);
    }
  };

  if (previewUrl) {
    return (
      <div className="relative">
        <div className="relative overflow-hidden rounded-2xl bg-muted">
          <img
            src={previewUrl}
            alt="Selected"
            className="w-full h-auto max-h-[400px] object-contain"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-3 right-3 rounded-full shadow-lg"
            onClick={onClear}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="mt-2 text-sm text-center text-muted-foreground">
          {selectedImage?.name}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "upload-zone cursor-pointer",
          isDragging && "active"
        )}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="flex flex-col items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-1 text-center">
              <p className="font-medium text-foreground">
                Drop your photo here
              </p>
              <p className="text-sm text-muted-foreground">
                or click to browse
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Camera className="h-4 w-4" />
              <span>Use a clear, front-facing photo for best results</span>
            </div>
          </div>
        </label>
      </div>
      
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      <div className="p-4 rounded-xl bg-muted/50 space-y-2">
        <p className="text-sm font-medium">Tips for best results:</p>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Use natural lighting</li>
          <li>• Face the camera directly</li>
          <li>• Avoid heavy makeup or filters</li>
          <li>• Keep a neutral expression</li>
        </ul>
      </div>
    </div>
  );
}
