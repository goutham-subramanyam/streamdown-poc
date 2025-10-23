# Vercel Streamdown Playground

An interactive playground for [Vercel Streamdown](https://github.com/vercel/streamdown) - a markdown renderer optimized for AI streaming.

## Features

- **Real-time markdown rendering** with live preview
- **Interactive code blocks** with syntax highlighting
- **Math expressions** support (LaTeX)
- **Unterminated chunks** handling for AI streaming
- **Modern UI** with responsive design
- **Example content** to get started quickly

## What is Streamdown?

Streamdown is an open-source Markdown renderer optimized for AI streaming. It handles:

- Unterminated chunks from streaming AI responses
- Interactive code blocks
- Math expressions
- Real-time rendering of partial content

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd vercel-streamdown-playground
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deployment

#### Deploy to Vercel

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

3. Follow the prompts to configure your deployment.

#### Deploy to other platforms

The app is built with Next.js and can be deployed to any platform that supports Node.js:

```bash
npm run build
npm start
```

## Usage

1. **Edit Markdown**: Use the left panel to write or edit markdown content
2. **Live Preview**: See the rendered output in real-time in the right panel
3. **Load Examples**: Click "Load Example" to see Streamdown's capabilities
4. **Clear & Start**: Click "Clear & Start" to begin with a clean slate

## Examples

The playground includes examples showcasing:

- Headers and text formatting
- Code blocks with syntax highlighting
- Math expressions (inline and block)
- Lists and tables
- Blockquotes and links
- All standard markdown features

## Technology Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Streamdown** - Markdown rendering
- **Vercel** - Deployment platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License - see package.json for details.

## Links

- [Vercel Streamdown GitHub](https://github.com/vercel/streamdown)
- [Vercel](https://vercel.com)
- [Next.js Documentation](https://nextjs.org/docs)
