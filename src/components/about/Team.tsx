import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const teamMembers = [
  { name: "Dr. Emily Carter", title: "Chief Clinical Officer, Ph.D., CCC-SLP", image: "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=200&h=200&auto=format&fit=crop", hint: "woman smiling professional" },
  { name: "Jessica Martinez", title: "Lead Pediatric Therapist, M.S., CCC-SLP", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&h=200&auto=format&fit=crop", hint: "therapist portrait" },
  { name: "David Chen", title: "Adult Stuttering Specialist, M.A., CCC-SLP", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&auto=format&fit=crop", hint: "man professional portrait" },
  { name: "Sarah Adams", title: "Autism Program Director, M.S., CCC-SLP", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop", hint: "professional woman" },
];

export default function Team() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Meet Our Team</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg mt-4">
            We are a team of over 250+ certified speech-language pathologists dedicated to providing the highest quality care.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center overflow-hidden">
              <CardHeader className="p-0">
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  width={200}
                  height={200}
                  className="w-full h-auto object-cover"
                  data-ai-hint={member.hint}
                />
              </CardHeader>
              <CardContent className="p-4">
                <p className="font-bold font-headline text-lg">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
