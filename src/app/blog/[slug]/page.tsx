
import { notFound } from 'next/navigation';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { format } from 'date-fns';
import BlogPostClient from '@/components/blog/BlogPostClient';

interface Post {
    id: string;
    slug: string;
    title: string;
    imageUrl: string;
    category: string;
    author: string;
    authorAvatar: string;
    createdAt: string; // Pass the raw timestamp
    content: string;
}

async function getPostBySlug(slug: string): Promise<Post | null> {
    if (!slug) return null;

    try {
        const postsCollection = collection(db, 'posts');
        const q = query(postsCollection, where("slug", "==", slug), limit(1));
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            return null;
        }

        const postDoc = querySnapshot.docs[0];
        const data = postDoc.data();
        
        return {
            id: postDoc.id,
            slug: data.slug,
            title: data.title,
            imageUrl: data.imageUrl || 'https://placehold.co/600x400.png',
            category: data.category,
            author: data.author,
            authorAvatar: data.authorAvatar || 'https://placehold.co/100x100.png',
            createdAt: data.createdAt, // Pass raw timestamp
            content: data.content
        };
    } catch (error) {
        console.error("Error fetching post: ", error);
        return null;
    }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
