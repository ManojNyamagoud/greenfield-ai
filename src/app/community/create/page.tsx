"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ImageUp, Send } from "lucide-react";

export default function CreatePostPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [content, setContent] = useState("");
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if(file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            }
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content) {
            toast({
                title: "Content is required",
                description: "Please write something for your post.",
                variant: "destructive",
            });
            return;
        }

        // In a real app, you would submit this data to your backend/Firestore
        console.log({ content, image: imagePreview });

        toast({
            title: "Post Created!",
            description: "Your post has been successfully shared with the community.",
        });

        // Redirect back to the community feed
        router.push("/community");
    }

  return (
    <div className="container mx-auto p-0">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Create a New Post</CardTitle>
          <CardDescription>
            Share your thoughts, ask a question, or post an update for the community.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="content">Your Message</Label>
                <Textarea
                    id="content"
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={5}
                    required
                />
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="image-upload">Add an Image (Optional)</Label>
                <div className="flex items-center gap-4">
                    <Input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} className="max-w-sm" />
                    <ImageUp className="h-6 w-6 text-muted-foreground" />
                </div>
            </div>

            {imagePreview && (
                <div>
                    <Label>Image Preview</Label>
                    <div className="mt-2 rounded-lg border overflow-hidden w-full max-w-md">
                        <img src={imagePreview} alt="Image preview" className="w-full h-auto object-cover"/>
                    </div>
                </div>
            )}

            <div className="flex justify-end">
                <Button type="submit">
                    <Send className="mr-2 h-4 w-4" />
                    Post to Community
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
