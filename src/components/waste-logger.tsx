"use client";

import { useState, useRef, ChangeEvent } from "react";
import Image from "next/image";
import { Upload, Loader2, ListChecks, CheckCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { analyzeWasteImage } from "@/app/lib/actions";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { WasteItem } from "@/app/lib/types";
import { useWasteStore } from "@/app/lib/hooks/use-waste-store";

export function WasteLogger() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dataUri, setDataUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [identifiedItems, setIdentifiedItems] = useState<WasteItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { addWasteLog } = useWasteStore();

  const placeholderImage = PlaceHolderImages[0];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit for GenAI
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 4MB.",
        });
        return;
      }
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));

      const reader = new FileReader();
      reader.onloadend = () => {
        setDataUri(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      
      // Reset state for new analysis
      setIdentifiedItems([]);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!dataUri) return;
    setIsLoading(true);
    setError(null);
    const result = await analyzeWasteImage(dataUri);
    setIsLoading(false);

    if (result.success && result.data?.items) {
      setIdentifiedItems(result.data.items);
      toast({
        title: "Analysis Complete",
        description: "Review the items and log your waste.",
      });
    } else {
      const errorMessage = result.error || "Failed to analyze image.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: errorMessage,
      });
    }
  };

  const handleLogWaste = () => {
    if (identifiedItems.length === 0) return;
    addWasteLog({ items: identifiedItems });
    toast({
      title: "Waste Logged!",
      description: "Your waste has been added to your dashboard.",
      action: (
        <CheckCircle className="text-primary" />
      ),
    });
    handleReset();
  };

  const handleReset = () => {
    setFile(null);
    setPreviewUrl(null);
    setDataUri(null);
    setIdentifiedItems([]);
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <ListChecks className="text-primary" />
            <span>Log Your Waste</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative aspect-[3/2] w-full rounded-md border-2 border-dashed flex flex-col items-center justify-center text-center overflow-hidden">
          {previewUrl ? (
            <Image src={previewUrl} alt="Food waste preview" layout="fill" objectFit="cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Image 
                src={placeholderImage.imageUrl}
                alt={placeholderImage.description}
                width={600}
                height={400}
                className="absolute inset-0 w-full h-full object-cover opacity-20"
                data-ai-hint={placeholderImage.imageHint}
              />
              <div className="z-10 p-4 bg-background/50 rounded-lg">
                <Upload className="w-10 h-10" />
                <p className="mt-2">Upload a photo to begin.</p>
              </div>
            </div>
          )}
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />

        {identifiedItems.length > 0 && (
          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Identified Items:</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              {identifiedItems.map((item, index) => (
                <li key={index}>
                  <span className="font-medium text-foreground">{item.name}</span> - {item.estimatedVolume}
                </li>
              ))}
            </ul>
          </div>
        )}

      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <Button 
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            disabled={isLoading}
        >
          <Upload className="mr-2 h-4 w-4" />
          {file ? 'Change Photo' : 'Select Photo'}
        </Button>
        <div className="flex gap-2">
            {file && identifiedItems.length === 0 && (
                <Button onClick={handleAnalyze} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Analyze Waste
                </Button>
            )}
            {identifiedItems.length > 0 && (
                <Button onClick={handleLogWaste}>
                    Log Waste
                </Button>
            )}
            {(file || identifiedItems.length > 0) && (
              <Button onClick={handleReset} variant="ghost">
                <RefreshCw className="h-4 w-4" />
                <span className="sr-only">Reset</span>
              </Button>
            )}
        </div>
      </CardFooter>
    </Card>
  );
}
