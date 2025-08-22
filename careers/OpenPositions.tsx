import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
  
const positions = [
    {
        category: "Speech-Language Pathologists",
        roles: [
            { title: "Private Clients (U.S. & International)", description: "Provide one-on-one therapy to a diverse range of clients across all U.S. states and internationally (UK, Australia, Canada).", tags: ["Remote", "Flexible", "1099"] },
            { title: "School SLPs (U.S.)", description: "Work with school districts to provide services to students. Full-time and part-time contract positions available by state.", tags: ["Remote", "Full-Time", "Part-Time"] },
        ]
    },
    {
        category: "Internal Team",
        roles: [
            { title: "Frontend Developer (React/Next.js)", description: "Join our tech team to build and enhance our therapy platform. Strong experience with modern frontend frameworks is required.", tags: ["Remote", "Full-Time", "W2"] },
            { title: "UX/UI Designer", description: "Design intuitive, accessible, and beautiful interfaces for our platform, ensuring a seamless experience for clients and therapists.", tags: ["Remote", "Contract"] },
            { title: "Appointment Setter", description: "Be the first point of contact for new clients, helping them schedule evaluations and answering initial questions.", tags: ["Remote", "Part-Time"] },
            { title: "Graphic Designer", description: "Create engaging visual content for our marketing materials, social media, and platform resources.", tags: ["Remote", "Part-Time"] },
        ]
    }
]
  
export default function OpenPositions() {
    return (
        <section className="py-16 md:py-24">
            <div className="container max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">
                        Open Positions
                    </h2>
                    <p className="mt-2 text-muted-foreground md:text-lg">Find the role that's the perfect fit for you.</p>
                </div>
                <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                    {positions.map((position, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-2xl font-headline">
                                {position.category}
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-6 pt-4">
                                {position.roles.map(role => (
                                    <div key={role.title} className="p-6 rounded-lg border bg-secondary/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                        <div className="flex-grow">
                                            <h3 className="font-bold text-lg">{role.title}</h3>
                                            <p className="text-muted-foreground mt-1 mb-3">{role.description}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {role.tags.map(tag => (
                                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <Button asChild>
                                                <Link href="#application-form">Apply Now</Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
