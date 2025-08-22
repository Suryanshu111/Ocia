
"use client";

import { useEffect, useState } from "react";
import { collection, query, onSnapshot, orderBy, DocumentData, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, FilePenLine } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Post extends DocumentData {
    id: string;
    title: string;
    slug: string;
    category: string;
    author: string;
    createdAt: string;
}

export default function AllPosts() {
  const { toast } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedPosts: Post[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedPosts.push({
            id: doc.id,
            title: data.title,
            slug: data.slug,
            category: data.category,
            author: data.author,
            createdAt: data.createdAt ? format(new Date(data.createdAt), "MMM d, yyyy") : 'N/A',
        });
      });
      setPosts(fetchedPosts);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching posts: ", error);
        toast({
            variant: "destructive",
            title: "Fetch Error",
            description: "Could not fetch the list of blog posts."
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);
  
  const handleDelete = async (postId: string) => {
    if (!window.confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
        return;
    }
    try {
        await deleteDoc(doc(db, "posts", postId));
        toast({
            title: "Post Deleted",
            description: "The blog post has been successfully deleted.",
        })
    } catch(error) {
        console.error("Error deleting post:", error);
        toast({
            variant: "destructive",
            title: "Delete Error",
            description: "Could not delete the post. Please try again.",
        })
    }
  }


  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (posts.length === 0) {
    return (
        <div className="text-center text-muted-foreground h-24 flex items-center justify-center">
            No blog posts found.
        </div>
    )
  }

  return (
    <>
    {/* Desktop View */}
    <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Published</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post) => (
              <TableRow key={post.id}>
                <TableCell>
                     <Link href={`/blog/${post.slug}`} className="font-medium text-primary hover:underline" target="_blank">
                        {post.title}
                    </Link>
                </TableCell>
                <TableCell><Badge variant="secondary">{post.category}</Badge></TableCell>
                <TableCell>{post.author}</TableCell>
                <TableCell>{post.createdAt}</TableCell>
                <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={`/dashboard/admin/blog-management/edit/${post.id}`}>
                            <FilePenLine className="h-4 w-4" />
                            <span className="sr-only">Edit Post</span>
                        </Link>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(post.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                        <span className="sr-only">Delete Post</span>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </div>
    {/* Mobile View */}
    <div className="md:hidden space-y-4">
        {posts.map(post => (
            <Card key={post.id} className="p-4">
                <div className="flex justify-between items-start">
                    <Link href={`/blog/${post.slug}`} className="font-bold hover:underline pr-4" target="_blank">
                        {post.title}
                    </Link>
                    <Badge variant="secondary">{post.category}</Badge>
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                    <p>By {post.author}</p>
                    <p>Published: {post.createdAt}</p>
                </div>
                <div className="mt-4 flex gap-2">
                    <Button asChild size="sm" className="flex-1">
                        <Link href={`/dashboard/admin/blog-management/edit/${post.id}`}>
                           <FilePenLine className="mr-2 h-4 w-4" /> Edit
                        </Link>
                    </Button>
                    <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleDelete(post.id)}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                </div>
            </Card>
        ))}
    </div>
    </>
  );
}
