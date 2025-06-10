
---

# 🗳️ Voting DApp

A modern, decentralized voting application built on the Ethereum blockchain. Add candidates, cast your vote (one per wallet), and view real-time voting stats — all within a sleek, responsive UI. Powered by **Solidity**, **Web3.js**, and **Tailwind CSS**. 🚀

---

## ✨ Features

* ➕ **Add Candidates**: Easily propose new candidates to the election.
* 🗳️ **One Wallet, One Vote**: Each Ethereum address can vote once.
* 📊 **Live Stats**: Watch the results update in real-time with percentage bars.
* 🔗 **MetaMask Integration**: Smooth authentication and transactions.
* 📱 **Responsive Design**: Works beautifully across desktop and mobile.

---

## 🛠️ Tech Stack

| Layer          | Technology                              |
| -------------- | --------------------------------------- |
| Smart Contract | Solidity `^0.8.0`                       |
| Frontend       | HTML, JavaScript, Web3.js, Tailwind CSS |
| Blockchain     | Ethereum (Sepolia, truffle)             |
| Wallet         | MetaMask                                |

---

## 📋 Prerequisites

* 🌐 Node.js (v16+)
* 🦊 MetaMask extension (installed and set up)
* ⚒️ truffle (for smart contract development)
* 🔹 Test ETH (via [Sepolia Faucet](https://sepolia.dev/))

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/aine1100/Votee
cd voting-dapp
```


### 2. Compile the Smart Contract

```bash
truffle compile
```

### 3. Deploy the Contract

```bash
truffle migrate
```

> 🔧 Update `contractAddress` in `public/app.js` with the deployed contract address.

### 4. Run the Frontend

```bash
npx live-server public
```

---

## 🎮 How to Use

1. **Connect MetaMask** 🦊
   Click the "Connect MetaMask" button and switch to the correct network (Hardhat or Sepolia).

2. **Add Candidates** ➕
   Enter the candidate's name and hit "Add".

3. **Vote** 🗳️
   Select a candidate and cast your vote (limited to one per wallet address).

4. **View Stats** 📊
   Live stats show vote counts and candidate percentages.

---

## 📂 Project Structure

```
voting-dapp/
├── contracts/
│   └── Voting.sol           # Smart contract
├── public/
│   ├── index.html           # Main UI
│   ├── app.js               # Web3 + interaction logic
│   └── build/contracts/     # ABI files
├── scripts/
│   └── deploy.js            # Deployment script
├── hardhat.config.js        # Hardhat configuration
└── README.md                # You're here!
```

---

## 🐛 Troubleshooting

* **ABI Missing?** Make sure `Voting.json` is placed in `public/build/contracts/`.
* **MetaMask Not Connecting?** Ensure it's unlocked and connected to the right network.
* **Wrong Contract Address?** Update it in `public/app.js`.
* **Already Voted?** One vote per Ethereum address is enforced.

---

## 🤝 Contributing

Contributions welcome! 🙌

1. **Fork** this repo.
2. **Create a branch**: `git checkout -b my-feature`
3. **Commit** your changes: `git commit -m "Add cool feature"`
4. **Push** to GitHub: `git push origin my-feature`
5. **Open a pull request**

---

## 📜 License

This project is licensed under the [MIT License](./LICENSE).

---

## 🙏 Acknowledgments

Built with ❤️ using:

* [Web3.js](https://web3js.readthedocs.io/)
* [Tailwind CSS](https://tailwindcss.com/)

Inspired by the power and potential of decentralized voting on Ethereum.

---

