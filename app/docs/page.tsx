"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Code, Copy, Check } from "lucide-react"
import { useState } from "react"

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group">
      <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
        <code>{code}</code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 rounded-md bg-background border border-border opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  )
}

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto max-w-7xl px-4 md:px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Documentation</h1>
            <p className="text-xl text-muted-foreground">
              Everything you need to integrate ChangelogWidget into your application.
            </p>
          </div>

          {/* Quick Start */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Code className="w-8 h-8" />
              Quick Start
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">1. Sign up and get your Widget ID</h3>
                <p className="text-muted-foreground mb-4">
                  Create a free account and navigate to the Embed Code page in your dashboard to get your unique Widget
                  ID.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">2. Add the script to your website</h3>
                <p className="text-muted-foreground mb-4">
                  Add this single line of code before the closing{" "}
                  <code className="bg-muted px-2 py-1 rounded">&lt;/body&gt;</code> tag:
                </p>
                <CodeBlock
                  language="html"
                  code={`<script src="https://cdn.changelogwidget.com/widget.js" data-widget-id="your-widget-id"></script>`}
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">3. Customize your widget</h3>
                <p className="text-muted-foreground mb-4">
                  Go to Widget Settings in your dashboard to customize colors, position, and appearance. Changes apply
                  instantly.
                </p>
              </div>
            </div>
          </section>

          {/* Installation Methods */}
          <section className="mb-16 border-t border-border pt-16">
            <h2 className="text-3xl font-bold mb-6">Installation Methods</h2>

            <div className="space-y-8">
              {/* HTML */}
              <div>
                <h3 className="text-2xl font-semibold mb-3">HTML / Static Sites</h3>
                <p className="text-muted-foreground mb-4">
                  For static HTML websites, add the script tag to your HTML file:
                </p>
                <CodeBlock
                  language="html"
                  code={`<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
   Your content 
  
  <script src="https://cdn.changelogwidget.com/widget.js" data-widget-id="your-widget-id"></script>
</body>
</html>`}
                />
              </div>

              {/* React */}
              <div>
                <h3 className="text-2xl font-semibold mb-3">React</h3>
                <p className="text-muted-foreground mb-4">
                  For React applications, use the useEffect hook to load the widget:
                </p>
                <CodeBlock
                  language="jsx"
                  code={`import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.changelogwidget.com/widget.js';
    script.setAttribute('data-widget-id', 'your-widget-id');
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return <div>Your app content</div>;
}`}
                />
              </div>

              {/* Next.js */}
              <div>
                <h3 className="text-2xl font-semibold mb-3">Next.js</h3>
                <p className="text-muted-foreground mb-4">
                  For Next.js applications, add the script to your layout or _document.js:
                </p>
                <CodeBlock
                  language="jsx"
                  code={`// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          src="https://cdn.changelogwidget.com/widget.js"
          data-widget-id="your-widget-id"
          async
        />
      </body>
    </html>
  );
}`}
                />
              </div>

              {/* WordPress */}
              <div>
                <h3 className="text-2xl font-semibold mb-3">WordPress</h3>
                <p className="text-muted-foreground mb-4">
                  Add the script to your WordPress theme's footer.php or use a plugin like "Insert Headers and Footers":
                </p>
                <CodeBlock
                  language="html"
                  code={` Add before wp_footer() 
<script src="https://cdn.changelogwidget.com/widget.js" data-widget-id="your-widget-id"></script>
<?php wp_footer(); ?>`}
                />
              </div>
            </div>
          </section>

          {/* Configuration */}
          <section className="mb-16 border-t border-border pt-16">
            <h2 className="text-3xl font-bold mb-6">Configuration Options</h2>
            <p className="text-muted-foreground mb-6">Customize the widget behavior using data attributes:</p>
            <div className="space-y-4">
              <div className="p-4 border border-border rounded-lg">
                <code className="text-primary">data-widget-id</code>
                <p className="text-sm text-muted-foreground mt-2">
                  Required. Your unique widget identifier from the dashboard.
                </p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <code className="text-primary">data-position</code>
                <p className="text-sm text-muted-foreground mt-2">
                  Optional. Widget position: "bottom-right", "bottom-left", "top-right", "top-left". Default:
                  "bottom-right"
                </p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <code className="text-primary">data-theme</code>
                <p className="text-sm text-muted-foreground mt-2">
                  Optional. Color theme: "light", "dark", "auto". Default: "auto"
                </p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <code className="text-primary">data-language</code>
                <p className="text-sm text-muted-foreground mt-2">
                  Optional. Language code (e.g., "en", "es", "fr"). Default: "en"
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-3">Example with options:</h3>
              <CodeBlock
                language="html"
                code={`<script 
  src="https://cdn.changelogwidget.com/widget.js" 
  data-widget-id="your-widget-id"
  data-position="bottom-left"
  data-theme="dark"
  data-language="en"
></script>`}
              />
            </div>
          </section>

          {/* API Reference */}
          <section className="mb-16 border-t border-border pt-16">
            <h2 className="text-3xl font-bold mb-6">JavaScript API</h2>
            <p className="text-muted-foreground mb-6">Control the widget programmatically using the JavaScript API:</p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Open the widget</h3>
                <CodeBlock language="javascript" code={`window.ChangelogWidget.open();`} />
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Close the widget</h3>
                <CodeBlock language="javascript" code={`window.ChangelogWidget.close();`} />
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Toggle the widget</h3>
                <CodeBlock language="javascript" code={`window.ChangelogWidget.toggle();`} />
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Mark all as read</h3>
                <CodeBlock language="javascript" code={`window.ChangelogWidget.markAllAsRead();`} />
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Listen to events</h3>
                <CodeBlock
                  language="javascript"
                  code={`window.ChangelogWidget.on('open', () => {
  console.log('Widget opened');
});

window.ChangelogWidget.on('close', () => {
  console.log('Widget closed');
});

window.ChangelogWidget.on('read', (entryId) => {
  console.log('Entry read:', entryId);
});`}
                />
              </div>
            </div>
          </section>

          {/* Styling */}
          <section className="mb-16 border-t border-border pt-16">
            <h2 className="text-3xl font-bold mb-6">Custom Styling</h2>
            <p className="text-muted-foreground mb-6">Override default styles using CSS custom properties:</p>
            <CodeBlock
              language="css"
              code={`:root {
  --changelog-primary-color: #3b82f6;
  --changelog-background: #ffffff;
  --changelog-text-color: #000000;
  --changelog-border-radius: 8px;
  --changelog-font-family: 'Inter', sans-serif;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --changelog-background: #1a1a1a;
    --changelog-text-color: #ffffff;
  }
}`}
            />
          </section>

          {/* Troubleshooting */}
          <section className="mb-16 border-t border-border pt-16">
            <h2 className="text-3xl font-bold mb-6">Troubleshooting</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Widget not appearing?</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Check that your Widget ID is correct</li>
                  <li>Ensure the script is loaded after the page content</li>
                  <li>Check browser console for any error messages</li>
                  <li>Verify your subscription is active</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Styling issues?</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Check for CSS conflicts with your site's styles</li>
                  <li>Try adjusting z-index if the widget is hidden behind other elements</li>
                  <li>Use browser DevTools to inspect the widget elements</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Need more help?</h3>
                <p className="text-muted-foreground mb-4">
                  Contact our support team at support@changelogwidget.com or visit our help center.
                </p>
                <Button asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  )
}
