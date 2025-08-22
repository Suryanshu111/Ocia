
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db, storage } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import RichTextEditor from "@/components/ui/RichTextEditor";
import Image from "next/image";

interface EditPostFormProps {
    postId: string;
}

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  slug: z.string().min(5, "Slug must be at least 5 characters."),
  category: z.string().min(2, "Category is required."),
  summary: z.string().min(10, "Summary must be at least 10 characters.").max(200, "Summary must be under 200 characters."),
  content: z.string().min(50, "Content must be at least 50 characters.").trim(),
  image: z.any()
    .optional()
    .refine((files) => !files || files.length === 0 || files?.[0]?.size <= 5000000, `Max file size is 5MB.`)
    .refine(
      (files) => !files || files.length === 0 || ["image/jpeg", "image/png", "image/webp"].includes(files?.[0]?.type),
      "Only .jpg, .png, and .webp formats are supported."
    ),
});

export default function EditPostForm({ postId }: EditPostFormProps) {
    const { toast } = useToast();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            slug: "",
            category: "",
            summary: "",
            content: "",
            image: undefined,
        },
    });

    useEffect(() => {
        const fetchPost = async () => {
            setIsFetching(true);
            try {
                const postRef = doc(db, 'posts', postId);
                const postSnap = await getDoc(postRef);

                if (postSnap.exists()) {
                    const postData = postSnap.data();
                    form.reset({
                        title: postData.title,
                        slug: postData.slug,
                        category: postData.category,
                        summary: postData.summary,
                        content: postData.content,
                    });
                    setExistingImageUrl(postData.imageUrl || null);
                } else {
                     toast({ variant: "destructive", title: "Not Found", description: "This blog post does not exist." });
                     router.push('/dashboard/admin/blog-management');
                }
            } catch (error) {
                 toast({ variant: "destructive", title: "Error", description: "Failed to fetch post data." });
                 console.error(error);
            } finally {
                setIsFetching(false);
            }
        }
        fetchPost();
    }, [postId, form, toast, router]);

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value;
        form.setValue("title", title);
        const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
        form.setValue("slug", slug);
    };

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        try {
            let imageUrl = existingImageUrl;
            if (values.image && values.image.length > 0) {
                const imageFile = values.image[0] as File;
                const storageRef = ref(storage, `blog-images/${Date.now()}-${imageFile.name}`);
                const uploadResult = await uploadBytes(storageRef, imageFile);
                imageUrl = await getDownloadURL(uploadResult.ref);
            }

            const postRef = doc(db, "posts", postId);
            await updateDoc(postRef, {
                title: values.title,
                slug: values.slug,
                category: values.category,
                summary: values.summary,
                content: values.content,
                imageUrl: imageUrl,
                updatedAt: new Date().toISOString(),
            });

            toast({
                title: "Blog Post Updated!",
                description: "The post has been successfully saved.",
            });
            router.push('/dashboard/admin/blog-management');

        } catch (error) {
            console.error("Error updating post:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to update the blog post. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    }

    if (isFetching) {
        return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Post Title</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., The Power of Play in Therapy" {...field} onChange={handleTitleChange} disabled={isLoading} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>URL Slug</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., the-power-of-play-in-therapy" {...field} disabled={isLoading} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Pediatrics" {...field} disabled={isLoading} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="image"
                    render={({ field: { onChange, value, ...rest } }) => (
                        <FormItem>
                            <FormLabel>Featured Image</FormLabel>
                            {existingImageUrl && (
                                <div className='my-2'>
                                    <Image src={existingImageUrl} alt="Current featured image" width={200} height={100} className="rounded-md object-cover" />
                                </div>
                            )}
                            <FormControl>
                                <Input type="file" onChange={(e) => onChange(e.target.files)} {...rest} disabled={isLoading} accept="image/png, image/jpeg, image/webp" />
                            </FormControl>
                            <FormDescription>Upload a new image to replace the existing one (max 5MB).</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="summary"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Summary</FormLabel>
                            <FormControl>
                                <Textarea placeholder="A short summary for the blog list page..." {...field} disabled={isLoading} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Content</FormLabel>
                            <FormControl>
                                <RichTextEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    disabled={isLoading}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Changes
                </Button>
            </form>
        </Form>
    );
}
