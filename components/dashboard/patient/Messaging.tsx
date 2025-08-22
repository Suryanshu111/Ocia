
"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db, storage } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, onSnapshot, addDoc, serverTimestamp, orderBy, updateDoc, writeBatch, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Loader2, Send, Paperclip, File as FileIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface Therapist {
    id: string;
    name: string;
    avatar: string;
}

interface Attachment {
    name: string;
    url: string;
    type: string;
}

interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: any;
    read: boolean;
    attachment?: Attachment;
}

export default function Messaging() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [therapists, setTherapists] = useState<Therapist[]>([]);
    const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [attachment, setAttachment] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [loadingTherapists, setLoadingTherapists] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!user) return;

        const fetchTherapists = async () => {
            setLoadingTherapists(true);
            const appointmentsQuery = query(
                collection(db, "appointments"),
                where("patientId", "==", user.uid),
                where("status", "in", ["Approved", "Completed"])
            );
            const querySnapshot = await getDocs(appointmentsQuery);
            const therapistIds = new Set<string>();
            querySnapshot.forEach(doc => therapistIds.add(doc.data().therapistId));

            if (therapistIds.size > 0) {
                const therapistsQuery = query(collection(db, "therapists"), where("__name__", "in", Array.from(therapistIds)));
                const therapistsSnapshot = await getDocs(therapistsQuery);
                const fetchedTherapists: Therapist[] = [];
                therapistsSnapshot.forEach(doc => {
                    fetchedTherapists.push({
                        id: doc.id,
                        name: doc.data().fullName,
                        avatar: doc.data().avatar || `https://placehold.co/100x100.png?text=${doc.data().fullName.charAt(0)}`
                    });
                });
                setTherapists(fetchedTherapists);
                if (fetchedTherapists.length > 0) {
                    setSelectedTherapist(fetchedTherapists[0]);
                }
            }
            setLoadingTherapists(false);
        };

        fetchTherapists();
    }, [user]);

    useEffect(() => {
        if (!user || !selectedTherapist) {
            setMessages([]);
            return;
        };

        setLoadingMessages(true);
        const chatId = [user.uid, selectedTherapist.id].sort().join('_');
        const messagesQuery = query(collection(db, `chats/${chatId}/messages`), orderBy("timestamp", "asc"));

        const unsubscribe = onSnapshot(messagesQuery, async (querySnapshot) => {
            const fetchedMessages: Message[] = [];
            const batch = writeBatch(db);
            querySnapshot.forEach(messageDoc => {
                const messageData = { id: messageDoc.id, ...messageDoc.data() } as Message;
                fetchedMessages.push(messageData);
                 if (messageData.senderId !== user.uid && !messageData.read) {
                    const msgRef = doc(db, `chats/${chatId}/messages`, messageDoc.id);
                    batch.update(msgRef, { read: true });
                }
            });
            await batch.commit();
            setMessages(fetchedMessages);
            setLoadingMessages(false);
        });

        return () => unsubscribe();
    }, [user, selectedTherapist]);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight });
        }
    }, [messages]);
    
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            if (e.target.files[0].size > 10 * 1024 * 1024) {
                toast({
                    variant: "destructive",
                    title: "File too large",
                    description: "Please select a file smaller than 10MB.",
                });
                return;
            }
            setAttachment(e.target.files[0]);
        }
    };


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !selectedTherapist || (!newMessage.trim() && !attachment)) return;

        setIsUploading(true);
        const chatId = [user.uid, selectedTherapist.id].sort().join('_');
        const chatDocRef = doc(db, 'chats', chatId);
        const messagesRef = collection(db, `chats/${chatId}/messages`);
        
        // Ensure the chat document exists with members
        const chatDocSnap = await getDocs(query(collection(db, 'chats'), where('__name__', '==', chatId)));
        if(chatDocSnap.empty){
            await setDoc(chatDocRef, {
                members: [user.uid, selectedTherapist.id],
                lastMessageTimestamp: serverTimestamp(),
            });
        }
        
        let attachmentURL: Attachment | undefined = undefined;

        if (attachment) {
            const storageRef = ref(storage, `chat_attachments/${chatId}/${Date.now()}_${attachment.name}`);
            try {
                const snapshot = await uploadBytes(storageRef, attachment);
                const url = await getDownloadURL(snapshot.ref);
                attachmentURL = { name: attachment.name, url, type: attachment.type };
            } catch (error) {
                console.error("Error uploading file:", error);
                toast({
                    variant: "destructive",
                    title: "Upload Failed",
                    description: "Could not upload your attachment. Please try again."
                });
                setIsUploading(false);
                return;
            }
        }

        await addDoc(messagesRef, {
            text: newMessage,
            senderId: user.uid,
            receiverId: selectedTherapist.id,
            timestamp: serverTimestamp(),
            read: false,
            ...(attachmentURL && { attachment: attachmentURL })
        });
        
        await updateDoc(chatDocRef, {
            lastMessageTimestamp: serverTimestamp(),
        })

        setNewMessage("");
        setAttachment(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
        setIsUploading(false);
    };

    return (
        <Card className="h-[calc(100vh-8rem)]">
            <div className="grid grid-cols-12 h-full">
                <div className="col-span-4 border-r">
                    <div className="p-4 border-b">
                        <h2 className="text-xl font-bold">Conversations</h2>
                    </div>
                    <ScrollArea className="h-[calc(100%-4rem)]">
                        {loadingTherapists ? <div className="p-4 flex justify-center items-center h-full"><Loader2 className="animate-spin" /></div> : (
                            therapists.map(therapist => (
                                <div key={therapist.id}
                                     className={cn("flex items-center gap-3 p-4 cursor-pointer hover:bg-accent", selectedTherapist?.id === therapist.id && "bg-accent")}
                                     onClick={() => setSelectedTherapist(therapist)}>
                                    <Avatar>
                                        <AvatarImage src={therapist.avatar} />
                                        <AvatarFallback>{therapist.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{therapist.name}</span>
                                </div>
                            ))
                        )}
                        {therapists.length === 0 && !loadingTherapists && <p className="p-4 text-muted-foreground">No conversations yet.</p>}
                    </ScrollArea>
                </div>

                <div className="col-span-8 flex flex-col h-full">
                    {selectedTherapist ? (
                        <>
                            <div className="p-4 border-b flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={selectedTherapist.avatar} />
                                    <AvatarFallback>{selectedTherapist.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <h2 className="text-xl font-bold">{selectedTherapist.name}</h2>
                            </div>
                            <ScrollArea className="flex-grow p-4" ref={scrollAreaRef as any}>
                                {loadingMessages ? <div className="flex justify-center items-center h-full"><Loader2 className="animate-spin" /></div> : (
                                    <div className="space-y-4">
                                        {messages.map(msg => (
                                            <div key={msg.id} className={cn("flex", msg.senderId === user?.uid ? "justify-end" : "justify-start")}>
                                                <div className={cn("p-3 rounded-lg max-w-xs lg:max-w-md", msg.senderId === user?.uid ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                                    {msg.text && <p>{msg.text}</p>}
                                                    {msg.attachment && (
                                                        <a href={msg.attachment.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mt-2 bg-black/10 p-2 rounded-md hover:bg-black/20">
                                                            <FileIcon className="h-5 w-5 flex-shrink-0" />
                                                            <span className="truncate text-sm">{msg.attachment.name}</span>
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </ScrollArea>
                            <div className="p-4 border-t bg-background">
                                {attachment && (
                                    <div className="flex items-center justify-between p-2 mb-2 rounded-md bg-muted">
                                        <div className="flex items-center gap-2 overflow-hidden">
                                            <FileIcon className="h-5 w-5 flex-shrink-0" />
                                            <span className="text-sm truncate">{attachment.name}</span>
                                        </div>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 flex-shrink-0" onClick={() => setAttachment(null)}>
                                            <X className="h-4 w-4"/>
                                        </Button>
                                    </div>
                                )}
                                <form onSubmit={handleSendMessage} className="flex gap-2">
                                    <Input value={newMessage} onChange={e => setNewMessage(e.target.value)} placeholder="Type a message..." disabled={isUploading}/>
                                    <Input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
                                    <Button type="button" variant="outline" size="icon" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                                        <Paperclip className="h-4 w-4" />
                                        <span className="sr-only">Add attachment</span>
                                    </Button>
                                    <Button type="submit" size="icon" disabled={isUploading || (!newMessage.trim() && !attachment)}>
                                        {isUploading ? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4" />}
                                        <span className="sr-only">Send message</span>
                                    </Button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col justify-center items-center h-full text-muted-foreground">
                            <p>Select a conversation to start chatting</p>
                        </div>
                    )}
                </div>
            </div>
        </Card>
    )
}
