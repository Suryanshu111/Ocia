
"use client";

import { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  imageUrl: string;
  category: string;
  summary: string;
  author: string;
  createdAt: string; // Use raw timestamp
}

const FeaturedPostSkeleton = () => (
  <Card className="md:col-span-2 lg:col-span-3">
    <div className="grid md:grid-cols-2">
      <div className="p-8 flex flex-col justify-center">
        <Skeleton className="h-6 w-1/4 mb-4" />
        <Skeleton className="h-10 w-full mb-4" />
        <Skeleton className="h-24 w-full mb-6" />
        <Skeleton className="h-8 w-1/2" />
      </div>
      <Skeleton className="w-full h-64 md:h-full" />
    </div>
  </Card>
);

const PostCardSkeleton = () => (
  <Card className="flex flex-col overflow-hidden w-full h-[400px]">
    <Skeleton className="h-48 w-full" />
    <CardContent className="p-6 flex-grow space-y-3">
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-12 w-full" />
    </CardContent>
    <CardFooter className="p-6 pt-0 flex justify-between items-center">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-4 w-1/4" />
    </CardFooter>
  </Card>
);

export default function BlogPage() {
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null);
  const [otherPosts, setOtherPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const postsCollection = collection(db, 'posts');
        const q = query(postsCollection, orderBy('createdAt', 'desc'));
        const postSnapshot = await getDocs(q);
        const postList = postSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            slug: data.slug,
            title: data.title,
            imageUrl: data.imageUrl || 'https://placehold.co/300x190.png',
            category: data.category,
            summary: data.summary,
            author: data.author,
            createdAt: data.createdAt,
          };
        });
        
        if (postList.length > 0) {
          setFeaturedPost(postList[0]);
          setOtherPosts(postList.slice(1));
        }

      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">Ocia Blog</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              Insights, tips, and stories on communication from our expert therapists.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeaturedPostSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredPost && (
                  <Card className="md:col-span-2 lg:col-span-3 overflow-hidden group shadow-lg">
                    <div className="grid md:grid-cols-2">
                       <div className="relative min-h-[300px] md:min-h-full">
                         <Image
                            src={featuredPost.imageUrl}
                            alt={featuredPost.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                       </div>
                       <div className="p-8 flex flex-col justify-center">
                          <Badge variant="secondary" className="mb-2 text-xs w-fit">{featuredPost.category}</Badge>
                          <Link href={`/blog/${featuredPost.slug}`}>
                            <h2 className="text-2xl lg:text-3xl font-bold font-headline mb-4 hover:text-primary transition-colors">
                              {featuredPost.title}
                            </h2>
                          </Link>
                          <p className="text-muted-foreground mb-6 line-clamp-3">{featuredPost.summary}</p>
                          <div className="flex justify-between items-center text-sm text-muted-foreground">
                             <span>By {featuredPost.author}</span>
                             <span>{featuredPost.createdAt ? format(new Date(featuredPost.createdAt), "MMMM d, yyyy") : ''}</span>
                          </div>
                           <Button asChild variant="link" className="p-0 h-auto mt-4 w-fit">
                             <Link href={`/blog/${featuredPost.slug}`}>
                                Read More <ArrowRight className="ml-2 h-4 w-4" />
                             </Link>
                           </Button>
                       </div>
                    </div>
                  </Card>
                )}

                {otherPosts.map((post) => (
                  <Card key={post.id} className="flex flex-col overflow-hidden group w-full h-full shadow-lg">
                    <CardHeader className="p-0">
                      <Link href={`/blog/${post.slug}`}>
                        <div className="relative w-full aspect-[16/10]">
                            <Image
                              src={post.imageUrl}
                              alt={post.title}
                              fill
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                      </Link>
                    </CardHeader>
                    <CardContent className="p-4 flex-grow">
                      <Badge variant="secondary" className="mb-2 text-xs">{post.category}</Badge>
                      <Link href={`/blog/${post.slug}`}>
                        <CardTitle className="text-lg font-headline hover:text-primary transition-colors leading-tight line-clamp-2">{post.title}</CardTitle>
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-3">{post.summary}</p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between items-center text-xs text-muted-foreground">
                      <span>By {post.author}</span>
                      <span>{post.createdAt ? format(new Date(post.createdAt), "MMMM d, yyyy") : ''}</span>
                    </CardFooter>
                  </Card>
                ))}
                
                {!featuredPost && otherPosts.length === 0 && (
                   <div className="text-center py-12 text-muted-foreground col-span-full">
                     <p>No blog posts found. Check back soon!</p>
                   </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
