// Web3 Configuration
const contractAddress = "0xYourActualSepoliaAddressHere"; 

const contractABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "wasteId",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "status",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "address",
        "name": "updatedBy",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "StatusUpdated",
    "type": "event"
  }
  // ... Paste any other remaining functions/events from WasteTracker.json here ...
];

// Global Web3 Variables
let provider;
let signer;
let wasteContract;

// Initialize connection to MetaMask and Smart Contract
async function initWeb3() {
    if (window.ethereum) {
        try {
            // 1. Create browser provider using Ethers.js v6
            provider = new ethers.BrowserProvider(window.ethereum);
            
            // 2. Request account access from MetaMask
            signer = await provider.getSigner();
            
            // 3. Instantiate the contract object instance
            wasteContract = new ethers.Contract(contractAddress, contractABI, signer);
            
            console.log("Web3 Initialized. Connected Account:", await signer.getAddress());
        } catch (error) {
            console.error("User denied account access or error occurred:", error);
        }
    } else {
        alert("MetaMask is not installed! Please install it to use the blockchain features.");
    }
}

// Automatically trigger initialization when page loads
$(document).ready(function() {
    initWeb3();
});