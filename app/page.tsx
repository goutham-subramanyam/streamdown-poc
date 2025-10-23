"use client";

import React, { useState, useEffect, useRef } from "react";
import { Streamdown } from "streamdown";

const exampleMarkdown = `# Welcome to Streamdown Playground

This is a **live preview** of Vercel Streamdown - a markdown renderer optimized for AI streaming.

## Features

- **Real-time rendering** of markdown content
- **Interactive code blocks** with syntax highlighting
- **Math expressions** support
- **Unterminated chunks** handling
- **Streaming optimization** for AI applications

### Code Example

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('Streamdown'));
\`\`\`

### Math Expressions

Inline math: $E = mc^2$

Block math:
$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

### Lists and Tables

**Unordered List:**
- Feature 1
- Feature 2
- Feature 3

**Ordered List:**
1. First item
2. Second item
3. Third item

**Table:**

| Feature | Status | Description |
|---------|--------|-------------|
| Streaming | ✅ | Real-time rendering |
| Code Blocks | ✅ | Syntax highlighting |
| Math | ✅ | LaTeX support |
| Tables | ✅ | Markdown tables |

### Blockquote

> Streamdown is designed to handle the unique challenges of streaming markdown content from AI models, including unterminated chunks and partial content.

### Links and Emphasis

Visit [Vercel](https://vercel.com) for more information about Streamdown.

*Italic text* and **bold text** are fully supported.

---

Try editing this markdown to see Streamdown in action!`;

export default function Home() {
  const [markdown, setMarkdown] = useState(exampleMarkdown);
  const [streamingContent, setStreamingContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingSpeed, setStreamingSpeed] = useState(1); // milliseconds per character
  const streamingRef = useRef<NodeJS.Timeout | null>(null);
  const currentIndexRef = useRef(0);

  const handleMarkdownChange = (newMarkdown: string) => {
    setMarkdown(newMarkdown);
    if (isStreaming) {
      stopStreaming();
    }
  };

  const loadExample = (example: string, autoStream: boolean = false) => {
    setMarkdown(example);
    if (isStreaming) {
      stopStreaming();
    }
    if (autoStream) {
      // Small delay to ensure markdown is set
      setTimeout(() => {
        startStreaming();
      }, 100);
    }
  };

  const startStreaming = () => {
    if (isStreaming) return;

    setIsStreaming(true);
    setStreamingContent("");
    currentIndexRef.current = 0;

    const streamText = () => {
      if (currentIndexRef.current < markdown.length) {
        setStreamingContent(markdown.slice(0, currentIndexRef.current + 1));
        currentIndexRef.current++;
        streamingRef.current = setTimeout(streamText, streamingSpeed);
      } else {
        setIsStreaming(false);
      }
    };

    streamText();
  };

  const stopStreaming = () => {
    if (streamingRef.current) {
      clearTimeout(streamingRef.current);
      streamingRef.current = null;
    }
    setIsStreaming(false);
    setStreamingContent(markdown);
  };

  const resetStreaming = () => {
    stopStreaming();
    setStreamingContent("");
    currentIndexRef.current = 0;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamingRef.current) {
        clearTimeout(streamingRef.current);
      }
    };
  }, []);

  // Update streaming content when markdown changes and not streaming
  useEffect(() => {
    if (!isStreaming) {
      setStreamingContent(markdown);
    }
  }, [markdown, isStreaming]);

  return (
    <div className="playground-container">
      <div className="min-h-screen p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Vercel Streamdown Playground
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Interactive playground for AI-optimized markdown rendering
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={() => loadExample(exampleMarkdown)}
                className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
              >
                Load Example
              </button>
              <button
                onClick={() => loadExample(exampleMarkdown, true)}
                className="px-4 py-2 bg-purple-500/80 text-white rounded-lg hover:bg-purple-500 transition-colors"
              >
                Load & Stream
              </button>
              <button
                onClick={() =>
                  loadExample(
                    "# Quick Start\n\nTry typing some **markdown** here!"
                  )
                }
                className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
              >
                Clear & Start
              </button>
            </div>

            {/* Streaming Controls */}
            <div className="mt-6 flex justify-center gap-4 flex-wrap">
              <button
                onClick={startStreaming}
                disabled={isStreaming}
                className="px-4 py-2 bg-green-500/80 text-white rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isStreaming ? "Streaming..." : "Start Streaming"}
              </button>
              <button
                onClick={stopStreaming}
                disabled={!isStreaming}
                className="px-4 py-2 bg-red-500/80 text-white rounded-lg hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Stop Streaming
              </button>
              <button
                onClick={resetStreaming}
                className="px-4 py-2 bg-blue-500/80 text-white rounded-lg hover:bg-blue-500 transition-colors"
              >
                Reset
              </button>
            </div>

            {/* Speed Control */}
            <div className="mt-4 flex justify-center items-center gap-4">
              <label className="text-white/90 text-sm">Streaming Speed:</label>
              <input
                type="range"
                min="10"
                max="200"
                value={streamingSpeed}
                onChange={(e) => setStreamingSpeed(Number(e.target.value))}
                className="w-32"
                disabled={isStreaming}
              />
              <span className="text-white/90 text-sm">{streamingSpeed}ms</span>
            </div>
          </div>

          {/* Main Playground */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Editor Panel */}
            <div className="editor-panel p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Markdown Editor
              </h2>
              <textarea
                value={markdown}
                onChange={(e) => handleMarkdownChange(e.target.value)}
                className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your markdown here..."
              />
            </div>

            {/* Preview Panel */}
            <div className="preview-panel p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Live Preview
                </h2>
                {isStreaming && (
                  <div className="flex items-center gap-2 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Streaming...</span>
                  </div>
                )}
              </div>
              <div className="h-96 overflow-y-auto border border-gray-300 rounded-lg p-4 bg-white relative">
                <div
                  className={`markdown-content ${
                    isStreaming ? "streaming-content" : ""
                  }`}
                >
                  <Streamdown>{streamingContent}</Streamdown>
                  {isStreaming && (
                    <span className="streaming-cursor text-blue-500 ml-1">
                      |
                    </span>
                  )}
                </div>
                {isStreaming && (
                  <div className="absolute bottom-4 right-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-white mb-6">
              Streamdown Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  AI Streaming Optimized
                </h3>
                <p className="text-white/80">
                  Handles unterminated chunks and partial content from AI models
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Interactive Code Blocks
                </h3>
                <p className="text-white/80">
                  Syntax highlighting and interactive code execution
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Math Expressions
                </h3>
                <p className="text-white/80">
                  Full LaTeX support for mathematical expressions
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center text-white/70">
            <p>
              Built with{" "}
              <a
                href="https://vercel.com"
                className="underline hover:text-white"
              >
                Vercel
              </a>{" "}
              and{" "}
              <a
                href="https://github.com/vercel/streamdown"
                className="underline hover:text-white"
              >
                Streamdown
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
