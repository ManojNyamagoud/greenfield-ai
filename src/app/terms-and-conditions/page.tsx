import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
    title: 'Terms & Conditions | GreenField AI',
};

export default function TermsAndConditionsPage() {
    return (
        <div className="container mx-auto max-w-4xl p-0">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Terms & Conditions for GreenField AI</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-muted-foreground">
                    <p className="font-semibold">Last Updated: {new Date().toLocaleDateString()}</p>
                    
                    <p>
                        Please read these Terms and Conditions ("Terms") carefully before using the GreenField AI mobile application (the "Service") operated by us. Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms.
                    </p>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">1. Accounts</h2>
                        <p>When you create an account with us, you must provide information that is accurate, complete, and current. You are responsible for safeguarding your password and for any activities or actions under your account.</p>
                    </section>
                    
                     <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">2. Service Disclaimer</h2>
                        <p className="font-bold text-destructive">The advice and information provided by GreenField AI, including but not limited to crop disease diagnosis, soil analysis, and irrigation schedules, are for informational purposes only.</p>
                        <p>
                           Our AI models provide suggestions based on the data provided. This information is not a substitute for professional agricultural advice from a qualified expert. We are not liable for any crop loss, damage, or financial loss resulting from the use of our Service. Always consult with a local agricultural professional before making significant farming decisions.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">3. User Content and Community Conduct</h2>
                        <p>You are solely responsible for the content you post, upload, or share in the community chat. You agree not to post content that is unlawful, harmful, defamatory, or infringes on the rights of others. We reserve the right, but not the obligation, to monitor and remove content that we determine, in our sole discretion, violates these Terms or is otherwise objectionable.</p>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">4. Third-Party Services</h2>
                        <p>Our Service relies on third-party services, including Firebase, AI APIs, and weather data providers. We are not responsible for the availability or accuracy of these third-party services.</p>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">5. Limitation of Liability</h2>
                        <p>In no event shall GreenField AI, nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, or other intangible losses, resulting from your use of the Service.</p>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">6. Account Termination</h2>
                        <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">7. Changes to Terms</h2>
                        <p>We reserve the right to modify or replace these Terms at any time. We will provide notice of any significant changes. By continuing to use the Service after those revisions become effective, you agree to be bound by the revised terms.</p>
                    </section>

                     <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">8. Contact Us</h2>
                        <p>If you have any questions about these Terms, please contact us at <a href="mailto:support@greenfield-ai.com" className="text-primary hover:underline">support@greenfield-ai.com</a>.</p>
                    </section>
                </CardContent>
            </Card>
        </div>
    );
}
