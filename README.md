# NWC Playground ⚡

A pure Nostr Wallet Connect (NWC) implementation playground for testing all NWC commands with Bitcoin Connect integration.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/krrish-sehgal/nwc-playground)

## 🚀 Features

- **Pure NWC Implementation** - Direct NWC protocol without WebLN abstraction
- **Bitcoin Connect Integration** - Easy wallet connection with Bitcoin Connect UI
- **Command Tester** - Test all NWC methods with parameter dialogs
- **Real-time Execution** - See command results instantly with detailed feedback
- **Modular Architecture** - Clean, maintainable component structure
- **Quick Zap Interface** - Send sats directly from the playground
- **Dark Mode Support** - Beautiful UI with light/dark themes

## 🎯 NWC Commands Supported

### Info Commands

- `getInfo` - Get wallet details and capabilities
- `getBalance` - Check current wallet balance
- `signMessage` - Sign messages with your node key

### Invoice Commands

- `makeInvoice` - Create Lightning invoices
- `lookupInvoice` - Look up invoice details

### Payment Commands

- `payInvoice` - Pay Lightning invoices
- `payKeysend` - Send keysend payments

### Transaction Commands

- `listTransactions` - View transaction history with detailed info

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + shadcn/ui
- **NWC SDK**: @getalby/sdk v6.0.1
- **Bitcoin Connect**: @getalby/bitcoin-connect-react v3.11.0
- **QR Codes**: qrcode.react
- **Package Manager**: pnpm

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/krrish-sehgal/nwc-playground.git
cd nwc-playground

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the playground.

## 🏗️ Project Structure

```
nwc-playground/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with theme provider
│   ├── page.tsx                 # Main page with tabs
│   └── globals.css              # Global styles
├── components/
│   ├── command-components/      # Modular command components
│   │   ├── copy-button.tsx
│   │   ├── copyable-code.tsx
│   │   ├── command-button.tsx
│   │   ├── command-category.tsx
│   │   ├── response-renderer.tsx
│   │   ├── execution-card.tsx
│   │   ├── types.ts
│   │   └── index.ts
│   ├── nwc-command-tester.tsx   # Main command testing interface
│   ├── nwc-connect-form.tsx     # Wallet connection form
│   ├── zap-interface.tsx        # Quick zap functionality
│   └── ui/                      # shadcn/ui components
├── lib/
│   └── utils.ts                 # Utility functions
└── public/                      # Static assets
```

## 🔑 How to Use

### 1. Connect Your Wallet

- Navigate to the "Wallet Info" tab
- Click the connect button
- Choose your Lightning wallet (Alby, Mutiny, etc.)
- Approve the connection

### 2. Test NWC Commands

- Go to the "Test Commands" tab
- Click any command button
- Enter required parameters (if needed)
- See execution results in real-time

### 3. Send Quick Zaps

- Switch to "Quick Zap Me" tab
- Select an amount (21, 100, 500, 1000, or 5000 sats)
- Confirm the payment
- Support the developer! ⚡

## 🎨 Features Highlights

### Smart Connection Detection

The playground automatically detects wallet connections from:

- Bitcoin Connect (`bc:config` in localStorage)
- Manual NWC URL input (`nwc:url` in localStorage)

### Enhanced Transaction Display

- Collapsible transaction cards
- Copy buttons for invoices, payment hashes, and preimages
- Detailed timestamps and fee information
- Color-coded incoming/outgoing transactions

### Copy-to-Clipboard Everywhere

- Hover over any code block to copy
- Individual copy buttons for specific fields
- Descriptive labels (Copy Invoice, Copy Hash, etc.)

Or click the button at the top of this README to deploy with one click!

### Environment Variables

No environment variables required! The app works out of the box.

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Open issues for bugs or feature requests
- Submit pull requests
- Improve documentation
- Share feedback

## 📝 License

MIT License - feel free to use this project however you'd like!

## 🙏 Acknowledgments

- [Alby](https://getalby.com/) - For the awesome NWC SDK and Bitcoin Connect
- [Vercel](https://vercel.com/) - For seamless deployment

## 📧 Contact

Built by [@krrish-sehgal](https://github.com/krrish-sehgal)

Lightning Address: `duescraper50@walletofsatoshi.com`

---

⚡ **Powered by Nostr Wallet Connect** ⚡
