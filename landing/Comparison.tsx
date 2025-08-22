
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const comparisonData = [
  { feature: "Unlimited Practice", ocia: true, inPerson: false },
  { feature: "Immediate Availability", ocia: true, inPerson: false },
  { feature: "Use Your Insurance", ocia: true, inPerson: true },
  { feature: "Convenience (No Travel)", ocia: true, inPerson: false },
];

export default function Comparison() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl md:text-4xl font-headline">
              A Better Way Forward
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Desktop Table */}
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-base font-bold">Feature</TableHead>
                    <TableHead className="text-center text-base font-bold">
                      Ocia
                      <p className="font-normal text-muted-foreground text-sm">
                        from $79.95/week
                      </p>
                    </TableHead>
                    <TableHead className="text-center text-base font-bold">
                      In-Person Therapy
                      <p className="font-normal text-muted-foreground text-sm">
                        from $225/session
                      </p>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonData.map((item) => (
                    <TableRow key={item.feature}>
                      <TableCell className="font-medium">{item.feature}</TableCell>
                      <TableCell className="text-center">
                        {item.ocia ? (
                          <Check className="h-6 w-6 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-red-500 mx-auto" />
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {item.inPerson ? (
                          <Check className="h-6 w-6 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-red-500 mx-auto" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {comparisonData.map((item) => (
                <Card key={item.feature} className="p-4 bg-secondary/30">
                  <h4 className="font-bold text-lg text-center mb-4">{item.feature}</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="font-semibold">Ocia</p>
                      {item.ocia ? (
                        <Check className="h-8 w-8 text-green-500 mx-auto mt-2" />
                      ) : (
                        <X className="h-8 w-8 text-red-500 mx-auto mt-2" />
                      )}
                    </div>
                     <div className="text-center">
                      <p className="font-semibold">In-Person</p>
                      {item.inPerson ? (
                        <Check className="h-8 w-8 text-green-500 mx-auto mt-2" />
                      ) : (
                        <X className="h-8 w-8 text-red-500 mx-auto mt-2" />
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
