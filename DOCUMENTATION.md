# Aethyl Documentation

Aethyl is a decentralized escrow platform designed to facilitate secure, trust-less transactions between parties. It combines on-chain smart contract security with powerful off-chain metadata management, providing a seamless and professional experience for Web3 commerce.

## 🏗 Architecture Overview

Aethyl follows a hybrid architecture, using the blockchain for trust and a centralized database for enhanced user experience.

- **On-Chain (Ethereum/Sepolia)**: The `AethylEscrow` smart contract handles all funds. It is responsible for locking ETH, releasing payments, and processing refunds.
- **Off-Chain (Next.js/MongoDB)**: A set of API routes manages escrow metadata (payer/payee details, transaction hashes, and formatted logs). This allows for fast searching, historical tracking, and a rich dashboard interface.

### ⛓ Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Web3**: Ethers.js v6
- **Database**: MongoDB (via Mongoose)
- **Smart Contracts**: Solidity ^0.8.20 (Hardhat)
- **UI/UX**: Tailwind CSS, Framer Motion, Lucide React

---

## 📄 Smart Contract: AethylEscrow

The core of Aethyl is the `AethylEscrow.sol` contract.

### Core States
- `Created`: The escrow is initialized with payer and payee addresses.
- `Funded`: The payer has locked the required funds into the contract.
- `Released`: The payer has approved the work, and funds have been sent to the payee.
- `Refunded`: The transaction is cancelled, and funds are returned to the payer.

### Key Functions
- `createEscrow(address _payer, address _payee)`: Initializes a new agreement.
- `fundEscrow(uint256 _escrowId)`: Accepts ETH and marks the escrow as funded.
- `releaseFunds(uint256 _escrowId)`: Transfers the locked ETH to the payee.
- `refund(uint256 _escrowId)`: Returns the locked ETH to the payer (can be initiated by either party in a dispute).

---

## 🛠 API Reference

The Aethyl API provides the bridge between the blockchain and the user interface.

### 1. Create Escrow
- **Endpoint**: `POST /api/escrow/create`
- **Description**: Registers a new escrow's metadata after its on-chain creation.
- **Payload**: `{ payer, payee, amount, escrowId, txHash }`

### 2. Fund Escrow
- **Endpoint**: `POST /api/escrow/fund`
- **Description**: Updates an existing record's status to `Funded`.
- **Payload**: `{ id, escrowId, txHash }`

### 3. Release Funds
- **Endpoint**: `POST /api/escrow/release`
- **Description**: Finalizes the payment and updates the metadata record.
- **Payload**: `{ id, txHash }`

### 4. Refund Escrow
- **Endpoint**: `POST /api/escrow/refund`
- **Description**: Marks the transaction as cancelled and records the refund.
- **Payload**: `{ id, txHash }`

### 5. Get Escrow Details
- **Endpoint**: `GET /api/escrow/[id]`
- **Description**: Fetches all available details for a specific escrow.

---

## 🚀 Setup & Installation

### Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Create a `.env` file with the following variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   SEPOLIA_RPC_URL=your_alchemy_or_infura_url
   PRIVATE_KEY=your_wallet_private_key
   ```

3. **Deploy Smart Contract**:
   ```bash
   npx hardhat compile
   npx hardhat run scripts/deploy.ts --network sepolia
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

---

## 🛡 Security & Trust

- **Immutable Logic**: Once deployed, the escrow terms are dictated by the smart contract, not a central authority.
- **Direct Transfers**: Funds are held within the `AethylEscrow` contract and are never accessible to the Aethyl team or server admins.
- **Public Auditability**: Every state transition (Funded, Released, Refunded) is recorded on the blockchain for full transparency.
