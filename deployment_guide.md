# Deployment Guide - AethylEscrow

Follow these steps to deploy the AethylEscrow smart contract to the Ethereum Sepolia Testnet.

## 1. Prerequisites
Ensure you have a wallet with some Sepolia ETH. You can get some from a faucet (e.g., Alchemy or Infura).

## 2. Environment Setup
Create a `.env` file in the root directory (already supported by [hardhat.config.ts](file:///Users/raziquemk/Desktop/Aethyl-api/hardhat.config.ts)):

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_wallet_private_key
ETHERSCAN_API_KEY=your_etherscan_api_key (optional, for verification)
```

> [!CAUTION]
> NEVER share your private key or commit your `.env` file to version control.

## 3. Compile and Deploy
Run the following commands in your terminal:

```bash
# Compile the contract
npx hardhat compile

# Deploy to Sepolia
npx hardhat run scripts/deploy.ts --network sepolia
```

## 4. Post-Deployment
Once deployed, you will see the contract address in your terminal. Copy and paste it into:
- [src/lib/constants.ts](file:///Users/raziquemk/Desktop/Aethyl-api/src/lib/constants.ts)
- Your `.env.local` for the backend if needed.

## 5. Verify (Optional)
To verify your contract on Etherscan:
```bash
npx hardhat verify --network sepolia DEPLOYED_CONTRACT_ADDRESS
```
