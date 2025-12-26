import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
    title: 'Privacy Policy | GreenField AI',
};

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto max-w-4xl p-0">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Privacy Policy for GreenField AI</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-muted-foreground">
                    <p className="font-semibold">Last Updated: {new Date().toLocaleDateString()}</p>
                    
                    <p>
                        Welcome to GreenField AI. We are committed to protecting your privacy and handling your data in an open and transparent manner. This Privacy Policy explains what data we collect, how we use it, and the choices you have regarding your information.
                    </p>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">1. Data We Collect</h2>
                        <p>To provide and improve our services, we collect the following types of information:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li><strong>Account Information:</strong> When you create an account, we collect your name and email address.</li>
                            <li><strong>Location Data:</strong> With your permission, we collect your device's location to provide location-specific services like weather alerts and irrigation advice.</li>
                            <li><strong>User Content:</strong> We collect the images of crops and soil you upload for analysis, text posts, comments, and messages you share in the community chat, and voice commands you give to our AI assistant.</li>
                            <li><strong>Usage Data:</strong> We automatically collect information about how you interact with our app, such as features used and time spent on the app. This helps us understand usage patterns and improve our services.</li>
                        </ul>
                    </section>
                    
                     <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">2. How We Use Your Data</h2>
                        <p>Your data is used to power the app's features and enhance your experience:</p>
                         <ul className="list-disc pl-6 space-y-1">
                            <li><strong>To Provide Services:</strong> Your crop images, soil photos, location, and voice inputs are processed by our AI models to provide you with disease detection, soil analysis, irrigation schedules, and answers to your questions.</li>
                            <li><strong>To Improve Our AI:</strong> We may use anonymized data to train and improve the accuracy of our AI models. We do not use your personal data for this purpose.</li>
                            <li><strong>For Communication:</strong> We use your email to send important notifications, such as weather alerts and replies to your community posts.</li>
                            <li><strong>To Ensure Security and Moderate Content:</strong> We use your data to maintain the security of our platform and automatically moderate content in the community chat to prevent spam and harmful content.</li>
                        </ul>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">3. Data Sharing and Disclosure</h2>
                        <p>We do not sell your personal data to third parties. We may share data under the following limited circumstances:</p>
                         <ul className="list-disc pl-6 space-y-1">
                            <li><strong>With Service Providers:</strong> We use third-party services like Firebase (for authentication, database, and storage), AI APIs (for analysis), and weather APIs. These services only have access to the data necessary to perform their functions and are obligated to protect it.</li>
                            <li><strong>For Legal Reasons:</strong> We may disclose your information if required by law or in response to a valid legal request.</li>
                        </ul>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">4. Data Storage and Security</h2>
                        <p>We take your data security seriously. We use Firebase, a secure platform provided by Google, to store your data. This includes:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li><strong>Firebase Authentication:</strong> Securely manages your login credentials.</li>
                            <li><strong>Cloud Firestore and Firebase Storage:</strong> Your data, including images and posts, is stored in a secure database and storage solution.</li>
                            <li><strong>Encryption:</strong> Data is encrypted both in transit and at rest.</li>
                            <li><strong>Access Control:</strong> We use strict access control rules (Firebase Security Rules) to ensure that only authorized users can access specific data.</li>
                        </ul>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">5. App Permissions</h2>
                        <p>We request the following permissions to enable specific features:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li><strong>Camera & Storage:</strong> To allow you to upload images of your crops and soil for analysis.</li>
                            <li><strong>Microphone:</strong> To enable the AI Voice Assistant feature.</li>
                            <li><strong>Location:</strong> To provide localized weather alerts and irrigation advice.</li>
                            <li><strong>Notifications:</strong> To send you important alerts about weather and community activity.</li>
                        </ul>
                    </section>
                    
                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">6. Data Deletion</h2>
                        <p>You can request the deletion of your account and associated data at any time. To do so, please contact us at <a href="mailto:support@greenfield-ai.com" className="text-primary hover:underline">support@greenfield-ai.com</a>. We will process your request in accordance with applicable laws.</p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">7. Children's Privacy</h2>
                        <p>GreenField AI is not intended for use by individuals under the age of 13. We do not knowingly collect personal data from children under 13.</p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">8. Changes to This Policy</h2>
                        <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy in the app or via email.</p>
                    </section>

                     <section className="space-y-2">
                        <h2 className="font-headline text-2xl font-semibold text-foreground">9. Contact Us</h2>
                        <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@greenfield-ai.com" className="text-primary hover:underline">support@greenfield-ai.com</a>.</p>
                    </section>
                </CardContent>
            </Card>
        </div>
    );
}
