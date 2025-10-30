import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AiContentSuggester } from "@/components/content/ai-content-suggester";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const FaqItem = ({ question, answer }: { question: string, answer: string }) => (
    <div className="border-b py-4">
      <h4 className="font-semibold">{question}</h4>
      <p className="text-muted-foreground mt-1">{answer}</p>
    </div>
  );
  
export default function ContentPage() {
    const banner1 = PlaceHolderImages.find(p => p.id === 'banner-promo-1');
    const banner2 = PlaceHolderImages.find(p => p.id === 'banner-promo-2');

    return (
        <div className="flex flex-col">
            <PageHeader title="Content Management" />
            <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <Tabs defaultValue="ai-suggestions">
                    <TabsList className="grid w-full grid-cols-4 mb-4">
                        <TabsTrigger value="ai-suggestions">AI Suggestions</TabsTrigger>
                        <TabsTrigger value="banners">Banners</TabsTrigger>
                        <TabsTrigger value="faqs">FAQs</TabsTrigger>
                        <TabsTrigger value="featured">Featured Sections</TabsTrigger>
                    </TabsList>
                    <TabsContent value="ai-suggestions">
                        <AiContentSuggester />
                    </TabsContent>
                    <TabsContent value="banners">
                        <Card>
                            <CardHeader>
                                <CardTitle>Manage Banners</CardTitle>
                                <CardDescription>Update promotional banners displayed in the app.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {[banner1, banner2].map((banner, index) => banner && (
                                    <div key={index} className="flex items-center justify-between gap-4 p-2 rounded-lg border">
                                        <Image src={banner.imageUrl} alt={banner.description} width={200} height={50} className="rounded-md" data-ai-hint={banner.imageHint} />
                                        <div className="flex-1">
                                            <p className="font-semibold">Banner {index + 1}</p>
                                            <p className="text-sm text-muted-foreground">Currently active</p>
                                        </div>
                                        <Button variant="outline">Edit</Button>
                                    </div>
                                ))}
                                <Button>Add New Banner</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="faqs">
                        <Card>
                            <CardHeader>
                                <CardTitle>Manage FAQs</CardTitle>
                                <CardDescription>Create, edit, and delete frequently asked questions.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <FaqItem question="What is the return policy?" answer="You can return any item within 30 days of purchase." />
                                <FaqItem question="How do I track my order?" answer="An email with a tracking link will be sent once your order ships." />
                                <FaqItem question="Do you ship internationally?" answer="Yes, we ship to most countries worldwide. Shipping fees may apply." />
                                <Button className="mt-4">Add New FAQ</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="featured">
                        <Card>
                            <CardHeader>
                                <CardTitle>Manage Featured Sections</CardTitle>
                                <CardDescription>Control which content is featured on the homepage.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Featured sections management UI goes here.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}
