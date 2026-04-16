export const docsContent = {
  'introduction': {
    title: 'Introduction to Aethyl',
    description: 'Aethyl is a decentralized escrow platform designed to facilitate secure, trust-less transactions between parties.',
    content: `
      What is Aethyl?
      Aethyl combines on-chain smart contract security with powerful off-chain metadata management, providing a seamless and professional experience for Web3 commerce.

      Why Aethyl?
      Traditional escrow services are slow, expensive, and require a central authority. Aethyl removes the middleman while keeping the user experience professional and fast.

      - **Security**: Funds are locked in smart contracts, not server databases.
      - **Transparency**: Every state transition is recorded on the Ethereum blockchain.
      - **Performance**: High-speed API for dashboard and search functionality.
    `
  },
  'quickstart': {
    title: 'Quickstart Guide',
    description: 'Get up and running with Aethyl in less than 5 minutes.',
    content: `
      1. Install Dependencies
      Clone the repository and install the required packages:
      \`\`\`bash
      npm install
      \`\`\`

      2. Environment Setup
      Create a \`.env\` file in the root directory:
      \`\`\`env
      MONGODB_URI=your_mongodb_url
      SEPOLIA_RPC_URL=your_rpc_url
      PRIVATE_KEY=your_wallet_key
      \`\`\`

      3. Run Locally
      Start the development server:
      \`\`\`bash
      npm run dev
      \`\`\`
    `
  },
  'tech-stack': {
    title: 'Technology Stack',
    description: 'The modern tools and frameworks that power Aethyl.',
    content: `
      Infrastructure
      - **Framework**: Next.js 15+ (App Router)
      - **Language**: TypeScript
      - **Database**: MongoDB (via Mongoose)

      Web3 & Contracts
      - **Library**: Ethers.js v6
      - **Environment**: Hardhat
      - **Smart Contracts**: Solidity ^0.8.20

      UI & Experience
      - **Styling**: Tailwind CSS
      - **Animations**: Framer Motion
      - **Icons**: Lucide React
    `
  },
  'smart-contracts': {
    title: 'Smart Contract Security',
    description: 'Understanding the security model of AethylEscrow.',
    content: `
      The AethylEscrow Contract
      The core logic resides in \`AethylEscrow.sol\`. It is designed to be immutable and secure.

      Key Security Features
      - **No Admin Access**: There is no "owner" who can withdraw funds. Funds can only be released to the payee or refunded to the payer.
      - **State-Based Protection**: Functions can only be called in certain states (e.g., you cannot refund an escrow that hasn't been funded).
      - **Pull vs Push**: Funds are transferred using the pull pattern when possible to avoid reentrancy and gas issues.
    `
  },
  'data-privacy': {
    title: 'Data Privacy',
    description: 'How we handle metadata and user information.',
    content: `
      Off-Chain Metadata
      While funds are on-chain, Aethyl stores transaction metadata off-chain to provide a better user experience.

      What we store:
      - Wallet addresses (Payer/Payee)
      - Transaction hashes
      - Escrow status updates
      - Creation timestamps

      What we DO NOT store:
      - Private keys
      - Passwords
      - Personal identifying information (PII) beyond wallet addresses.
    `
  }
};
