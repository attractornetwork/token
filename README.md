# Attractor Token (ATTRA)

An ERC20 token with burn functionality built on Ethereum.

## Overview

Attractor is a standard ERC20 token with the following specifications:

- **Name:** Attractor
- **Symbol:** ATTRA
- **Decimals:** 18
- **Total Supply:** 500,000,000 ATTRA

The token implements OpenZeppelin's ERC20 and ERC20Burnable extensions, allowing token holders to burn their own tokens or burn tokens from other addresses with approval.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory with the following variables:

```bash
MAINNET_RPC_URL=<your-mainnet-rpc-url>
MAINNET_DEPLOYER_PRIVATE_KEY=<your-mainnet-private-key>
SEPOLIA_RPC_URL=<your-sepolia-rpc-url>
SEPOLIA_DEPLOYER_PRIVATE_KEY=<your-sepolia-private-key>
ETHERSCAN_API_KEY=<your-etherscan-api-key>
```

## Usage

### Compile Contracts

```bash
npx hardhat compile
```

### Run Tests

```bash
npx hardhat test
```

### Run Tests with Gas Report

```bash
REPORT_GAS=true npx hardhat test
```

### Deploy to Sepolia

```bash
npx hardhat ignition deploy ignition/modules/Attra.ts \
    --network sepolia \
    --parameters ignition/parameters/sepolia.json \
    --verify
```

### Deploy to Mainnet

```bash
npx hardhat ignition deploy ignition/modules/Attra.ts \
    --network mainnet \
    --parameters ignition/parameters/mainnet.json \
    --verify
```

The `--verify` flag automatically verifies contracts on Etherscan after deployment.

## Contract Details

The `Attractor` contract accepts a `recipient` address in its constructor. Upon deployment, the entire initial supply of 500,000,000 ATTRA tokens is minted to this recipient address.

## Deployed Contracts

- **Mainnet:** [0xa5Ea28C216E24168C1610Ede3c6200a23d3EF3EF](https://etherscan.io/token/0xa5Ea28C216E24168C1610Ede3c6200a23d3EF3EF)
- **Sepolia:** [0x9bcF6a22Af3968355F7e4DC585456c8D50782471](https://sepolia.etherscan.io/token/0x9bcF6a22Af3968355F7e4DC585456c8D50782471)

## License

MIT
