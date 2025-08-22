
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function TermsAndConditionsPage() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-16 md:py-24">
        <div className="container max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl font-headline text-center">
                Terms and Conditions
              </CardTitle>
              <p className="text-sm text-muted-foreground text-center pt-2">Last updated: {lastUpdated}</p>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
                <Separator className="my-4"/>
              <h2>1. Introduction</h2>
              <p>Welcome to Ocia ("Company", "we", "our", "us")! These Terms of Service ("Terms", "Terms of Service") govern your use of our website and services (collectively, "Service") operated by Ocia. Our Privacy Policy also governs your use of our Service and explains how we collect, safeguard and disclose information that results from your use of our web pages. Your agreement with us includes these Terms and our Privacy Policy ("Agreements"). You acknowledge that you have read and understood Agreements, and agree to be bound of them.</p>
              
              <h2>2. Accounts</h2>
              <p>When you create an account with us, you guarantee that you are above the age of 18, and that the information you provide us is accurate, complete, and current at all times. Inaccurate, incomplete, or obsolete information may result in the immediate termination of your account on Service. You are responsible for maintaining the confidentiality of your account and password, including but not limited to the restriction of access to your computer and/or account.</p>

              <h2>3. Prohibited Uses</h2>
              <p>You may use Service only for lawful purposes and in accordance with Terms. You agree not to use Service: in any way that violates any applicable national or international law or regulation; for the purpose of exploiting, harming, or attempting to exploit or harm minors in any way by exposing them to inappropriate content or otherwise; to transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter," "spam," or any other similar solicitation.</p>

              <h2>4. Intellectual Property</h2>
              <p>The Service and its original content (excluding Content provided by users), features and functionality are and will remain the exclusive property of Ocia and its licensors. Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Ocia.</p>

              <h2>5. Termination</h2>
              <p>We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not to a breach of Terms. If you wish to terminate your account, you may simply discontinue using the Service. All provisions of Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity and limitations of liability.</p>

              <h2>6. Governing Law</h2>
              <p>These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which the company is based, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.</p>
              
              <h2>7. Changes To Service</h2>
              <p>We reserve the right to withdraw or amend our Service, and any service or material we provide via Service, in our sole discretion without notice. We will not be liable if for any reason all or any part of Service is unavailable at any time or for any period. From time to time, we may restrict access to some parts of Service, or the entire Service, to users, including registered users.</p>

              <h2>8. Contact Us</h2>
              <p>Please send your feedback, comments, requests for technical support by email to <a href="mailto:contact@ocia.com">contact@ocia.com</a>.</p>

            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
