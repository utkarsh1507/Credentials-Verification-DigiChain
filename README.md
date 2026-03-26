# Credential Verification using Blockchain (DigiChain)

A decentralized application (DApp) that enables educational institutions and organizations to issue verifiable, tamper-proof, and permanent digital certificates to students using the Ethereum blockchain.

## 🌟 Key Features

- **Decentralized Storage:** All certificate files and metadata are securely pinned to IPFS via Pinata.
- **Tamper-proof Verification:** Each credential is minted as an ERC721 Non-Fungible Token (NFT) on the Ethereum (Sepolia) blockchain.
- **Role-based Access Control (RBAC):** Only authorized issuers (addresses granted the `ISSUER_ROLE`) can mint certificates.
- **Beautiful UI:** A modern, responsive interface built with React, Vite, and Wagmi, featuring interactive Web3 animations and built-in Light/Dark modes.
- **Instant Retrieval:** Fetches and displays all certificates owned by a user directly from the blockchain via the Alchemy SDK.

---

## 🏗️ Architecture

The project consists of three main components:

### 1. Smart Contract (`src/CertificateNFT.sol`)
Built using **Foundry** and **OpenZeppelin**. It is an ERC721 smart contract featuring URI storage. It enforces strict role handling to ensure only trusted wallets can issue credentials, while any party can verify the certificate's authenticity.

### 2. Backend API (`backend/`)
A lightweight **Node.js/Express** server that acts as a secure bridge to IPFS. It handles:
- File uploads (`multer`)
- Pinning images/PDFs to the Pinata IPFS network (`/upload`)
- Pinning JSON metadata to Pinata (`/upload-json`)

### 3. Frontend DApp (`cert-dapp/`)
Built with **React**, **Vite**, **RainbowKit**, and **Wagmi**.
- Connects to user wallets securely (MetaMask, WalletConnect, etc.).
- Allows Issuers to input student details, attach a certificate file, and initiate the minting transaction.
- Allows Students (or anyone) to securely view their earned credentials globally.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [Foundry](https://getfoundry.sh/)
- A [Pinata](https://pinata.cloud/) Account (for IPFS pinning)
- An [Alchemy](https://www.alchemy.com/) Account (for querying NFTs)
- A WalletConnect Project ID

### 1. Smart Contract Deployment
```bash
# Install dependencies
forge install

# Compile contracts
forge build

# Deploy to testnet (Sepolia)
forge script script/DeployCertificateNFT.s.sol:DeployCertificateNFT --rpc-url <YOUR_RPC_URL> --private-key <YOUR_PRIVATE_KEY> --broadcast
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create a .env file with your Pinata credentials
echo "PINATA_API_KEY=your_key" > .env
echo "PINATA_SECRET_API_KEY=your_secret" >> .env

# Run the server (runs on http://localhost:3000)
node index.js
```

### 3. Frontend Setup
```bash
cd cert-dapp
npm install

# Create a .env file with your required API keys
echo "VITE_ALCHEMY_API_KEY=your_alchemy_key" > .env
echo "VITE_WALLETCONNECT_PROJECT_ID=your_wc_id" >> .env

# Run the React app
npm run dev
```

---

## 🔐 Security Information
- **Key Management:** Private keys and API secrets are never hardcoded and are strictly loaded via `.env` files (ignored in version control).
- **Access Control:** The minting process is strictly protected using OpenZeppelin's `AccessControl`.
- **Immutability:** Certificates stored on IPFS are permanent and cannot be retroactively modified without recording a transaction on the blockchain.

## 🛠️ Built With
- **Smart Contracts:** Solidity, Foundry, OpenZeppelin
- **Frontend Framework:** React.js, Vite
- **Web3 Integration:** Wagmi, RainbowKit, Alchemy SDK, Ethers
- **Backend Infrastructure:** Express.js, Multer
- **Decentralized Storage:** Pinata (IPFS)