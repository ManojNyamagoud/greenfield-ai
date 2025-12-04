"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, ThumbsUp, PlusCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mockPosts = [
  {
    id: "1",
    author: "Jane Doe",
    authorAvatar: PlaceHolderImages.find(p => p.id === "user-avatar")?.imageUrl,
    timestamp: "2 hours ago",
    content: "My tomato plants are looking a bit yellow. Any ideas what could be causing this? I've been watering them regularly.",
    image: PlaceHolderImages.find(p => p.id === "crop-disease-placeholder")?.imageUrl,
    likes: 12,
    comments: 4,
  },
  {
    id: "2",
    author: "Farmer John",
    authorAvatar: PlaceHolderImages.find(p => p.id === "user-avatar")?.imageUrl,
    timestamp: "5 hours ago",
    content: "Just finished rotating my crops for the season. Feeling good about the soil health for the next planting. I highly recommend rotating corn with soybeans!",
    image: null,
    likes: 45,
    comments: 12,
  },
];


export default function CommunityPage() {
  return (
    <div className="container mx-auto p-0 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Farm Chat Community
          </h1>
          <p className="text-muted-foreground">
            Share knowledge and connect with fellow farmers.
          </p>
        </div>
        <Button asChild>
          <Link href="/community/create">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Post
          </Link>
        </Button>
      </div>

      <div className="space-y-6">
        {mockPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar>
                        <AvatarImage src={post.authorAvatar} />
                        <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{post.author}</p>
                        <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4">{post.content}</p>
              {post.image && (
                <div className="mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={post.image}
                    alt="Post image"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
              <div className="flex items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                        <ThumbsUp className="h-4 w-4 mr-2" /> {post.likes}
                    </Button>
                </div>
                 <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" /> {post.comments}
                    </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
