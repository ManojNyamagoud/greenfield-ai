"use client";

import { useState } from "react";
import { analyzeSoilQuality } from "@/ai/flows/analyze-soil-quality";
import type { AnalyzeSoilQualityOutput } from "@/ai/flows/analyze-soil-quality";
import ImageUpload from "@/components/feature-specific/image-upload";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  TestTube2,
  Sprout,
  Droplets,
  FlaskConical,
  Star,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SoilAnalysisPage() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeSoilQualityOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const placeholder = PlaceHolderImages.find(
    (p) => p.id === "soil-analysis-placeholder"
  );

  const handleImageChange = (imageDataUri: string | null) => {
    setImage(imageDataUri);
    setResult(null);
  };

  const handleAnalyzeSoil = async () => {
    if (!image) {
      toast({
        title: "No Image Selected",
        description: "Please upload an image of your soil first.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await analyzeSoilQuality({ photoDataUri: image });
      setResult(response);
    } catch (error) {
      console.error("Error analyzing soil:", error);
      toast({
        title: "Analysis Failed",
        description:
          "There was an error analyzing the soil image. Please try again.",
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
          AI Soil Analysis
        </h1>
        <p className="text-muted-foreground">
          Upload a soil image to get instant analysis and recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>1. Upload Soil Image</CardTitle>
            <CardDescription>
              Take a clear, well-lit picture of a soil sample from your farm.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ImageUpload
              onImageChange={handleImageChange}
              placeholderImage={placeholder?.imageUrl}
              placeholderHint={placeholder?.imageHint}
            />
            <Button
              onClick={handleAnalyzeSoil}
              disabled={!image || loading}
              className="mt-4 w-full"
            >
              {loading ? "Analyzing..." : "Analyze Soil"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Analysis Report</CardTitle>
            <CardDescription>
              Detailed soil health report and recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && <AnalysisSkeleton />}
            {!loading && result && <AnalysisResult result={result} />}
            {!loading && !result && (
              <div className="flex h-[450px] items-center justify-center rounded-lg border-2 border-dashed bg-muted/50">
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

function AnalysisResult({ result }: { result: AnalyzeSoilQualityOutput }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-headline text-sm font-semibold text-muted-foreground">
            Texture
          </h3>
          <p className="text-lg font-bold">{result.texture}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-headline text-sm font-semibold text-muted-foreground">
            pH Level
          </h3>
          <p className="text-lg font-bold">{result.phIndication}</p>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <h3 className="mb-2 flex items-center gap-2 font-headline font-semibold text-muted-foreground">
          <Star className="h-4 w-4" /> Quality Score
        </h3>
        <div className="flex items-center gap-4">
          <Progress value={result.qualityScore} className="w-full" />
          <span className="font-bold">{result.qualityScore}%</span>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <h3 className="mb-3 flex items-center gap-2 font-headline font-semibold text-muted-foreground">
          <Sprout className="h-4 w-4" /> Suggested Crops
        </h3>
        <div className="flex flex-wrap gap-2">
          {result.suggestedCrops.map((crop) => (
            <Badge key={crop} variant="secondary" className="text-sm">
              {crop}
            </Badge>
          ))}
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <h3 className="mb-2 flex items-center gap-2 font-headline font-semibold text-muted-foreground">
          <FlaskConical className="h-4 w-4" /> Fertilizer Advice
        </h3>
        <p className="text-sm leading-relaxed">
          {result.fertilizerDosageRecommendation}
        </p>
      </div>
    </div>
  );
}

function AnalysisSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}
