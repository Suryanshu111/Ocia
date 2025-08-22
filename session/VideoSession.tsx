
"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { formatDistanceToNow } from "date-fns";
import { Button } from "../ui/button";
import { PhoneOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import Script from "next/script";

interface Appointment {
    id: string;
    therapistName: string;
    patientName: string;
    sessionTimestamp: string;
    videoRoomUrl: string;
    patientId: string;
}

interface VideoSessionProps {
    appointment: Appointment;
}

declare global {
    interface Window {
      JitsiMeetExternalAPI: any;
    }
  }

export default function VideoSession({ appointment }: VideoSessionProps) {
    const { user } = useAuth();
    const router = useRouter();
    const [timeRemaining, setTimeRemaining] = useState("");
    const jitsiContainerRef = useRef<HTMLDivElement>(null);
    const jitsiApiRef = useRef<any>(null);
    const [isJitsiReady, setIsJitsiReady] = useState(false);

    const handleEndCall = () => {
        if (user && user.uid === appointment.patientId) {
            router.push('/dashboard/patient');
        } else {
            router.push('/dashboard/therapist');
        }
    }

    // Initialize Jitsi Meet once the script is loaded and API is available
    useEffect(() => {
        if (!isJitsiReady || !jitsiContainerRef.current || !user || jitsiApiRef.current) {
            return;
        }

        const domain = 'meet.jit.si';
        const roomName = appointment.videoRoomUrl.split('/').pop() || '';
        const options = {
            roomName: roomName,
            width: '100%',
            height: '100%',
            parentNode: jitsiContainerRef.current,
            interfaceConfigOverwrite: { 
                TOOLBAR_BUTTONS: [
                    'microphone', 'camera', 'closedcaptions', 'desktop', 'fullscreen',
                    'fodeviceselection', 'hangup', 'profile', 'chat', 'recording',
                    'livestreaming', 'etherpad', 'sharedvideo', 'settings', 'raisehand',
                    'videoquality', 'filmstrip', 'invite', 'feedback', 'stats', 'shortcuts',
                    'tileview', 'videobackgroundblur', 'download', 'help', 'mute-everyone',
                    'security'
                ],
                SETTINGS_SECTIONS: [ 'devices', 'language', 'moderator', 'profile', 'sounds' ],
                SHOW_JITSI_WATERMARK: false,
                },
                configOverwrite: {
                startWithAudioMuted: false,
                startWithVideoMuted: false,
                prejoinPageEnabled: false,
                },
                userInfo: {
                    displayName: user.displayName || 'User'
                }
        };

        try {
            const api = new window.JitsiMeetExternalAPI(domain, options);
            jitsiApiRef.current = api;
            api.addEventListener('videoConferenceLeft', handleEndCall);
        } catch (error) {
            console.error("Failed to initialize Jitsi Meet:", error);
        }
        

        return () => {
            if (jitsiApiRef.current) {
                jitsiApiRef.current.removeEventListener('videoConferenceLeft', handleEndCall);
                jitsiApiRef.current.dispose();
                jitsiApiRef.current = null;
            }
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, appointment.videoRoomUrl, isJitsiReady]);

    // Timer logic
    useEffect(() => {
        const sessionEnd = new Date(appointment.sessionTimestamp).getTime() + 30 * 60 * 1000;
        const interval = setInterval(() => {
            const remaining = formatDistanceToNow(sessionEnd, { addSuffix: true });
            setTimeRemaining(remaining);
            if(new Date() > new Date(sessionEnd)) {
                 handleEndCall();
            }
        }, 1000);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        return () => clearInterval(interval);
    }, [appointment.sessionTimestamp]);

    
    const participantName = user && user.uid === appointment.patientId ? appointment.therapistName : appointment.patientName;

    return (
        <>
        <Script
            src="https://meet.jit.si/external_api.js"
            onLoad={() => setIsJitsiReady(true)}
            strategy="lazyOnload"
        />
        <div className="container mx-auto p-4 md:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Video Session</CardTitle>
                    <CardDescription>In session with {participantName}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div ref={jitsiContainerRef} className="aspect-video w-full bg-black rounded-lg text-white flex items-center justify-center">
                       {!isJitsiReady && (
                         <Alert className="max-w-md bg-gray-800 border-gray-700 text-gray-300">
                            <Loader2 className="h-5 w-5 animate-spin mr-3"/>
                            <AlertTitle>Loading Video Call...</AlertTitle>
                            <AlertDescription>
                                Please wait while we connect you to the session.
                            </AlertDescription>
                        </Alert>
                       )}
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">Session ends {timeRemaining}</p>
                    <Button variant="destructive" size="lg" onClick={() => jitsiApiRef.current?.executeCommand('hangup')}>
                        <PhoneOff className="mr-2 h-5 w-5" />
                        End Call
                    </Button>
                </CardFooter>
            </Card>
        </div>
        </>
    )
}
