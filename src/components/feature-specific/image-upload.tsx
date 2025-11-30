"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageChange: (imageDataUri: string | null) => void;
  placeholderImage?: string;
  placeholderHint?: string;
  className?: string;
}

export default function ImageUpload({
  onImageChange,
  placeholderImage,
  placeholderHint,
  className,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onImageChange(result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
      onImageChange(null);
    }
  };

  const finalImageSrc = preview || placeholderImage;

  return (
    <div className={cn("relative w-full aspect-[3/2]", className)}>
      <label
        htmlFor="image-upload"
        className="group flex h-full w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed bg-muted/50 transition-colors hover:border-primary hover:bg-primary/5"
      >
        {finalImageSrc ? (
          <Image
            src={finalImageSrc}
            alt="Image preview"
            width={600}
            height={400}
            className="h-full w-full object-cover transition-opacity group-hover:opacity-50"
            data-ai-hint={placeholderHint}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Upload className="h-8 w-8" />
            <span>Click to upload image</span>
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex flex-col items-center gap-2 text-white">
            <Upload className="h-8 w-8" />
            <span>Change Image</span>
          </div>
        </div>
      </label>
      <input
        id="image-upload"
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={handleFileChange}
      />
    </div>
  );
}
