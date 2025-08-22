
"use client";

import Image from 'next/image';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

interface Post {
    id: string;
    slug: string;
    title: string;
    imageUrl: string;
    category: string;
    author: string;
    authorAvatar: string;
    createdAt: string; // Expecting raw timestamp
    content: string;
}

interface BlogPostClientProps {
    post: Post;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const postDate = post.createdAt ? new Date(post.createdAt) : null;
  
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-12 md:py-20">
        <article className="container max-w-4xl mx-auto">
          <header className="mb-8 text-center">
            <Badge variant="default" className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold font-headline">{post.title}</h1>
            <div className="mt-6 flex justify-center items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={post.authorAvatar} alt={post.author} />
                  <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{post.author}</span>
              </div>
              <span>•</span>
              {postDate && (
                <time dateTime={postDate.toISOString()}>
                    {format(postDate, "MMMM d, yyyy")}
                </time>
              )}
            </div>
          </header>

          <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-12 shadow-lg">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          
          <div 
            className="prose prose-lg dark:prose-invert max-w-none mx-auto"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

        </article>
      </main>
      <Footer />
    </div>
  );
}
