import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Check, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";

const payData = [
  { feature: "Hourly Pay Rate", w2: "$45 - $60", contract: "$55 - $70", info: "1099 contractors typically earn a higher hourly rate to compensate for self-employment taxes and lack of benefits." },
  { feature: "Net Rate (After Taxes)", w2: "Lower (employer withholds)", contract: "Higher (you manage taxes)", info: "W2 employees have taxes automatically deducted. 1099 contractors make estimated tax payments, but can deduct business expenses." },
  { feature: "Business Deductions", w2: "Limited", contract: "Extensive", info: "As a 1099 contractor, you can deduct expenses like home office, internet, supplies, and continuing education." },
  { feature: "Schedule Flexibility", w2: "Varies", contract: "Full Control", info: "Contractors have complete control over their work hours and client load." },
  { feature: "Annual Earning Estimate", w2: "$93,600 - $124,800", contract: "$114,400 - $145,600", info: "Estimates based on a full-time caseload. Your actual earnings may vary." },
];

export default function PayStructure() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container max-w-5xl">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl md:text-4xl font-headline">
              Pay & Work Structure
            </CardTitle>
            <CardDescription className="md:text-lg mt-2">
                Earn more and enjoy the independence of being a 1099 contractor.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TooltipProvider>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-base font-bold w-1/3">Feature</TableHead>
                    <TableHead className="text-center text-base font-bold">W2 Employee</TableHead>
                    <TableHead className="text-center text-base font-bold text-primary">1099 Contractor (You)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payData.map((item) => (
                    <TableRow key={item.feature}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <span>{item.feature}</span>
                        <Tooltip>
                            <TooltipTrigger>
                                <Info className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="max-w-xs">{item.info}</p>
                            </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell className="text-center">{item.w2}</TableCell>
                      <TableCell className="text-center font-bold text-primary">{item.contract}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TooltipProvider>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
