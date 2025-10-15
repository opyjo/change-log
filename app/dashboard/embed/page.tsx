"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PageHeader } from "@/components/dashboard/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/embed/code-block"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Info, Zap, Shield, Code2 } from "lucide-react"

const WIDGET_ID = "clw8x9y2k0000"

const htmlCode = ` Add this script before closing </body> tag 
<script src="https://cdn.changelogwidget.com/widget.js"></script>
<script>
  ChangelogWidget.init({
    widgetId: '${WIDGET_ID}',
  });
</script>`

const reactCode = `// Install the package
npm install @changelogwidget/react

// Import and use in your component
import { ChangelogWidget } from '@changelogwidget/react';

function App() {
  return (
    <div>
      <ChangelogWidget widgetId="${WIDGET_ID}" />
    </div>
  );
}`

const nextCode = `// Install the package
npm install @changelogwidget/react

// Add to your layout.tsx or page.tsx
import { ChangelogWidget } from '@changelogwidget/react';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <ChangelogWidget widgetId="${WIDGET_ID}" />
      </body>
    </html>
  );
}`

const wordpressCode = ` Add to your theme's footer.php or use a plugin like "Insert Headers and Footers" 
<script src="https://cdn.changelogwidget.com/widget.js"></script>
<script>
  ChangelogWidget.init({
    widgetId: '${WIDGET_ID}',
  });
</script>`

export default function EmbedPage() {
  return (
    <DashboardLayout>
      <PageHeader title="Embed Code" description="Add the changelog widget to your website" />

      <div className="space-y-6">
        {/* Widget ID */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code2 className="w-5 h-5" />
              Your Widget ID
            </CardTitle>
            <CardDescription>Use this ID to connect your widget to your account</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <code className="flex-1 bg-secondary/50 border border-border rounded-lg px-4 py-3 font-mono text-sm">
                {WIDGET_ID}
              </code>
              <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Installation instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Installation</CardTitle>
            <CardDescription>Choose your platform and copy the code snippet</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="html" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="html">HTML</TabsTrigger>
                <TabsTrigger value="react">React</TabsTrigger>
                <TabsTrigger value="nextjs">Next.js</TabsTrigger>
                <TabsTrigger value="wordpress">WordPress</TabsTrigger>
              </TabsList>
              <TabsContent value="html" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Add this code snippet to your HTML file, right before the closing <code>&lt;/body&gt;</code> tag.
                </p>
                <CodeBlock code={htmlCode} />
              </TabsContent>
              <TabsContent value="react" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Install our React package and add the component to your app.
                </p>
                <CodeBlock code={reactCode} language="jsx" />
              </TabsContent>
              <TabsContent value="nextjs" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Install our React package and add the component to your Next.js layout or page.
                </p>
                <CodeBlock code={nextCode} language="jsx" />
              </TabsContent>
              <TabsContent value="wordpress" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Add this code to your WordPress theme or use a plugin to insert it in the footer.
                </p>
                <CodeBlock code={wordpressCode} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">Optimized for performance. Less than 10KB gzipped.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Secure & Private</h3>
                  <p className="text-sm text-muted-foreground">GDPR compliant. No tracking or cookies.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Auto Updates</h3>
                  <p className="text-sm text-muted-foreground">Changes reflect instantly. No redeployment needed.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Help alert */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Need help with installation? Check out our{" "}
            <a href="/docs" className="text-accent hover:underline">
              documentation
            </a>{" "}
            or{" "}
            <a href="/support" className="text-accent hover:underline">
              contact support
            </a>
            .
          </AlertDescription>
        </Alert>
      </div>
    </DashboardLayout>
  )
}
