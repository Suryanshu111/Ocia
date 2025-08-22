import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Clock, Video, MessageSquare } from 'lucide-react';

interface SessionDetailsProps {
  price: number;
  duration: number;
  format: string[];
  responseTime: string;
}

export default function SessionDetails({ price, duration, format, responseTime }: SessionDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Session Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="font-semibold">Price</span>
          </div>
          <span>${price} / {duration}-minute session</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-primary" />
            <span className="font-semibold">Format</span>
          </div>
          <div className='flex gap-2'>
            {format.map(f => <Badge key={f} variant="outline">{f}</Badge>)}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="font-semibold">Response Time</span>
          </div>
          <span>{responseTime}</span>
        </div>
      </CardContent>
    </Card>
  );
}
