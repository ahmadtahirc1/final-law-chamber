"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChatbotTab } from "@/components/ai-assistant/chatbot-tab"
import { DocumentTab } from "@/components/ai-assistant/document-tab"
import { TrackerTab } from "@/components/ai-assistant/tracker-tab"

export default function AIAssistantPage() {
  return (
    <main className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-balance">
            AI-Powered <span className="gradient-text">Legal Assistant</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get instant legal guidance, document assistance, and case tracking
          </p>
        </div>

        <Tabs defaultValue="chatbot" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="tracker">Case Tracker</TabsTrigger>
          </TabsList>

          <TabsContent value="chatbot">
            <ChatbotTab />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentTab />
          </TabsContent>

          <TabsContent value="tracker">
            <TrackerTab />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
