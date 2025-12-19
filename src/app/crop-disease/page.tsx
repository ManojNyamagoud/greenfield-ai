"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import { detectCropDisease } from "@/ai/flows/detect-crop-diseases";
import type { DetectCropDiseaseOutput } from "@/ai/flows/detect-crop-diseases";
import ImageUpload from "@/components/feature-specific/image-upload";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AlertTriangle, Leaf, Syringe, Zap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function CropDiseasePage() {
  const [image, setImage] = useState<string | null>(null);
  const [cropName, setCropName] = useState<string>("");
  const [result, setResult] = useState<DetectCropDiseaseOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const placeholder = PlaceHolderImages.find(
    (p) => p.id === "crop-disease-placeholder"
  );

  const handleImageChange = (imageDataUri: string | null) => {
    setImage(imageDataUri);
    setResult(null);
  };

  const handleDetectDisease = async () => {
    if (!image || !cropName) {
      toast({
        title: "Missing Information",
        description: "Please upload an image and enter the crop name.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await detectCropDisease({ photoDataUri: image, cropName });
      setResult(response);
    } catch (error) {
      console.error("Error detecting crop disease:", error);
      toast({
        title: "Analysis Failed",
        description:
          "There was an error analyzing the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-0">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          AI Crop Disease Detection
        </h1>
        <p className="text-muted-foreground">
          Upload a photo of a plant leaf to identify potential diseases.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>1. Provide Crop Details</CardTitle>
            <CardDescription>
              Enter the crop name and upload a clear leaf image.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="crop-name">Crop Name</Label>
              <Input 
                id="crop-name"
                placeholder="e.g., Tomato, Corn"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                disabled={loading}
              />
            </div>
            <ImageUpload
              onImageChange={handleImageChange}
              placeholderImage={placeholder?.imageUrl}
              placeholderHint={placeholder?.imageHint}
            />
            <Button
              onClick={handleDetectDisease}
              disabled={!image || !cropName || loading}
              className="mt-4 w-full"
            >
              {loading ? "Analyzing..." : "Detect Disease"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Analysis Results</CardTitle>
            <CardDescription>
              The AI-powered diagnosis will appear below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && <AnalysisSkeleton />}
            {!loading && result && <AnalysisResult result={result} cropName={cropName} />}
            {!loading && !result && (
              <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed bg-muted/50">
                <p className="text-muted-foreground">
                  Results will be displayed here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AnalysisResult({ result, cropName }: { result: DetectCropDiseaseOutput, cropName: string }) {
  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-lg border bg-card p-4">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-primary/10 p-2 text-primary">
            <Leaf className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">
              Disease in {cropName}
            </h3>
            <p className="text-lg text-foreground">{result.diseaseName}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4 rounded-lg border bg-card p-4">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-accent/10 p-2 text-accent">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">Severity</h3>
            <p className="text-lg text-foreground">{result.severity}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4 rounded-lg border bg-card p-4">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-secondary/20 p-2 text-secondary-foreground">
            <Syringe className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">
              Treatment Steps
            </h3>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {result.treatmentSteps}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalysisSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}
