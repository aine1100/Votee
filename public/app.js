const contractAddress = "0xC7d11BB10402790f12b679BEaC6639253ebd58Cb";
let contractABI;
let web3;
let votingContract;

async function loadABI() {
    try {
        const response = await fetch('/build/contracts/Voting.json');
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        contractABI = await response.json();
        return true;
    } catch (err) {
        console.error("Failed to load ABI:", err);
        alert("Could not load contract ABI. Ensure Voting.json is in public/build/contracts/.");
        return false;
    }
}

async function connectMetaMask() {
    if (typeof window.ethereum === 'undefined') {
        alert("MetaMask not detected! Please install MetaMask.");
        return;
    }
    try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        web3 = new Web3(window.ethereum);
        const accounts = await web3.eth.getAccounts();
        if (accounts.length === 0) {
            alert("No accounts found. Please ensure MetaMask is unlocked.");
            return;
        }
        const account = accounts[0];
        document.getElementById('account').innerText = `Connected: ${account.slice(0, 6)}...${account.slice(-4)}`;
        if (!contractABI) {
            const abiLoaded = await loadABI();
            if (!abiLoaded) return;
        }
        try {
            votingContract = new web3.eth.Contract(contractABI.abi, contractAddress);
            await loadCandidates(votingContract, account);
        } catch (err) {
            console.error("Failed to initialize contract:", err);
            alert("Invalid contract address or ABI. Verify contract deployment.");
        }
    } catch (err) {
        console.error("Failed to connect MetaMask:", err);
        alert(`Failed to connect MetaMask: ${err.message}`);
    }
}

async function addCandidate() {
    const candidateName = document.getElementById("candidateInput").value.trim();
    if (!candidateName) {
        alert("Please enter a candidate name.");
        return;
    }
    if (!votingContract) {
        alert("Contract not initialized. Please connect MetaMask first.");
        return;
    }
    try {
        const accounts = await web3.eth.getAccounts();
        if (accounts.length === 0) {
            alert("No accounts found. Please ensure MetaMask is unlocked.");
            return;
        }
        await votingContract.methods.addCandidate(candidateName).send({ from: accounts[0] });
        alert("Candidate added successfully!");
        document.getElementById("candidateInput").value = "";
        await loadCandidates(votingContract, accounts[0]);
    } catch (err) {
        console.error("Error adding candidate:", err);
        alert(`Failed to add candidate: ${err.message}`);
    }
}

async function loadCandidates(contract, account) {
    if (!contract) {
        alert("Contract not initialized. Please connect MetaMask first.");
        return;
    }
    try {
        const count = await contract.methods.candidatesCount().call();
        const hasVoted = await contract.methods.voters(account).call();
        const list = document.getElementById("candidates");
        const stats = document.getElementById("statistics");
        list.innerHTML = "";
        stats.innerHTML = "";
        let totalVotes = 0;
        const voteData = [];

        for (let i = 1; i <= count; i++) {
            const candidate = await contract.methods.candidates(i).call();
            totalVotes += parseInt(candidate.voteCount);
            voteData.push({ name: candidate.name, votes: parseInt(candidate.voteCount) });

            const li = document.createElement("li");
            li.className = "flex justify-between items-center p-2 bg-gray-50 rounded-md";
            li.innerHTML = `<span>${candidate.name} - ${candidate.voteCount} votes</span>`;
            if (!hasVoted) {
                const button = document.createElement("button");
                button.innerHTML = "Vote";
                button.className = "bg-blue-500 text-white py-1 px-3 rounded-md hover:bg-blue-600";
                button.onclick = () => vote(contract, account, i);
                li.appendChild(button);
            } else {
                li.innerHTML += `<span class="text-gray-500 italic">Already voted</span>`;
            }
            list.appendChild(li);
        }

        // Display statistics
        stats.innerHTML = `<p class="font-semibold">Total Votes: ${totalVotes}</p>`;
        if (hasVoted) {
            stats.innerHTML += `<p class="text-red-500">You have already voted.</p>`;
        }
        voteData.forEach(candidate => {
            const percentage = totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(2) : 0;
            const statDiv = document.createElement("div");
            statDiv.className = "mt-2";
            statDiv.innerHTML = `
                <div class="flex justify-between">
                    <span>${candidate.name}</span>
                    <span>${candidate.votes} votes (${percentage}%)</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                    <div class="bg-blue-500 h-2.5 rounded-full" style="width: ${percentage}%"></div>
                </div>
            `;
            stats.appendChild(statDiv);
        });
    } catch (err) {
        console.error("Error loading candidates:", err);
        alert(`Error loading candidates: ${err.message}`);
    }
}

async function vote(contract, account, candidateId) {
    if (!contract) {
        alert("Contract not initialized. Please connect MetaMask first.");
        return;
    }
    try {
        const hasVoted = await contract.methods.voters(account).call();
        if (hasVoted) {
            alert("You have already voted!");
            return;
        }
        await contract.methods.vote(candidateId).send({ from: account });
        alert("Vote successfully cast!");
        await loadCandidates(contract, account);
    } catch (err) {
        console.error("Error casting vote:", err);
        alert(`Transaction failed: ${err.message}`);
    }
}