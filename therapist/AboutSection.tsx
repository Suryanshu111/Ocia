import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Languages, Calendar, CheckCircle } from 'lucide-react';

interface AboutSectionProps {
  bio: string;
  experience: number;
  languages: string[];
  availability: string;
}

export default function AboutSection({ bio, experience, languages, availability }: AboutSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>About</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-6">{bio}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            <span>{experience || 'N/A'}+ years of experience</span>
          </div>
          <div className="flex items-center gap-2">
            <Languages className="w-5 h-5 text-primary" />
            <span>Speaks: {Array.isArray(languages) && languages.length > 0 ? languages.join(', ') : 'Not specified'}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            <span className="font-semibold">{availability || 'Availability not set'}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
