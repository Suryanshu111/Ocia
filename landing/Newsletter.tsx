import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container max-w-3xl mx-auto">
        <Card className="text-center p-6 md:p-10 items-center">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold font-headline">
              Get Colorful Tips to Improve Speech
            </CardTitle>
            <CardDescription className="md:text-lg mt-2 max-w-md mx-auto">
              Subscribe to our newsletter for colorful tips and insights to improve
              speech, sent straight to your inbox.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex max-w-md mx-auto gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-grow text-base"
              />
              <Button type="submit">Get Tips</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
