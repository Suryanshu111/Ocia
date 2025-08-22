import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Silver",
    price: "$99",
    pricePeriod: "/month",
    description: "For those getting started on their speech journey.",
    features: [
      "1 live session/month",
      "3 AI sessions/month",
      "Personalized homework",
      "Advanced analytics",
      "Progress tracking",
      "Priority support",
    ],
    isPopular: false,
  },
  {
    name: "Gold",
    price: "$319.80",
    pricePeriod: "/month",
    description: "For those committed to making significant progress.",
    features: [
      "4 live sessions/month",
      "Unlimited AI practice",
      "All Silver features",
    ],
    isPopular: true,
  },
  {
    name: "Insurance/Financial Aid",
    price: "Custom",
    pricePeriod: "",
    description: "For those using insurance or needing financial assistance.",
    features: [
        "Coverage for eligible members",
        "Flexible payment options",
        "Dedicated support specialist",
    ],
    isPopular: false,
    cta: "Apply for Aid",
    ctaVariant: "outline",
  }
];

export default function PricingPlans() {
  return (
    <section id="pricing-plans" className="py-16 md:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary border-2 shadow-lg' : ''}`}>
                {plan.isPopular && (
                    <div className="bg-primary text-primary-foreground text-center py-1 font-bold rounded-t-md">Most Popular</div>
                )}
              <CardHeader className="items-center text-center">
                <CardTitle className="text-3xl font-headline">{plan.name}</CardTitle>
                <div className="flex items-baseline">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.pricePeriod}</span>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg" variant={plan.ctaVariant as any || "default"}>
                  {plan.cta || "Select Plan"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
